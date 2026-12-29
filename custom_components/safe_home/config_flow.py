"""Einrichtungs- und Options-Dialog für Safe Home."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import CONF_NAME
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.selector import (
    BooleanSelector,
    EntitySelector,
    EntitySelectorConfig,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
    TimeSelector,
)

from .const import (
    CONF_ALARM_LIGHTS,
    CONF_AUTO_ARM,
    CONF_AUTO_ARM_DELAY,
    CONF_AUTO_DISARM,
    CONF_AWAY_SENSORS,
    CONF_CAMERAS,
    CONF_CODE,
    CONF_CODE_ARM_REQUIRED,
    CONF_CRITICAL,
    CONF_DELAYED_SENSORS,
    CONF_ENTRY_DELAY_AWAY,
    CONF_ENTRY_DELAY_NIGHT,
    CONF_EXIT_DELAY_AWAY,
    CONF_EXIT_DELAY_NIGHT,
    CONF_MAIN_AREA,
    CONF_MEDIA_PLAYERS,
    CONF_NIGHT_AUTO,
    CONF_NIGHT_END,
    CONF_NIGHT_ONLY_HOME,
    CONF_NIGHT_SENSORS,
    CONF_NIGHT_START,
    CONF_NOTIFY_DISARM_ACTION,
    CONF_NOTIFY_SERVICES,
    CONF_NOTIFY_STATE_CHANGES,
    CONF_NOTIFY_WRONG_CODE,
    CONF_OPEN_POLICY,
    CONF_PERSONS,
    CONF_REARM,
    CONF_SIRENS,
    CONF_TAMPER_NOTIFY,
    CONF_SIREN_DURATION,
    CONF_TRIGGER_TIME,
    CONF_TTS_ENTITY,
    DEFAULTS,
    DOMAIN,
    NAME,
    OPEN_POLICY_BLOCK,
    OPEN_POLICY_BYPASS,
)
from .i18n import clean_main_area

AUTO_KEY = "auto_mode_initial"  # Startwert des Schalters „Anwesenheits-Automatik“


def _seconds(max_value: int = 3600) -> NumberSelector:
    return NumberSelector(
        NumberSelectorConfig(
            min=0, max=max_value, step=1, mode=NumberSelectorMode.BOX,
            unit_of_measurement="s",
        )
    )


def _entities(domain: str | list[str], multiple: bool = True, **kwargs: Any) -> EntitySelector:
    return EntitySelector(EntitySelectorConfig(domain=domain, multiple=multiple, **kwargs))


def _sv(values: dict[str, Any], key: str) -> dict[str, Any]:
    """suggested_value – erlaubt das Leeren von Listenfeldern."""
    value = values.get(key, DEFAULTS.get(key))
    return {"suggested_value": value} if value not in (None, "") else {}


def _def(values: dict[str, Any], key: str) -> Any:
    value = values.get(key, DEFAULTS.get(key))
    return DEFAULTS.get(key) if value is None else value


def _notify_options(hass: HomeAssistant, current: list[str]) -> list[str]:
    services = sorted(
        name
        for name in hass.services.async_services_for_domain("notify")
        if name not in ("send_message",)
    )
    for item in current or []:
        if item not in services:
            services.append(item)
    return services


def schema_sensors(values: dict[str, Any], with_name: bool = False) -> vol.Schema:
    """Frage 1: Welche Sensoren?"""
    sensor_sel = _entities("binary_sensor")
    name = {}
    if with_name:
        name = {
            vol.Required(CONF_NAME, default=values.get(CONF_NAME, NAME)): TextSelector(),
            # Haus, Wohnung oder ein eigener Name – später auf der Safe-Home-Seite änderbar
            vol.Required(CONF_MAIN_AREA, default=_def(values, CONF_MAIN_AREA)): SelectSelector(
                SelectSelectorConfig(
                    options=["house", "apartment"], custom_value=True, mode=SelectSelectorMode.DROPDOWN, translation_key="main_area"
                )
            ),
        }
    return vol.Schema(
        {
            **name,
            vol.Optional(CONF_AWAY_SENSORS, description=_sv(values, CONF_AWAY_SENSORS)): sensor_sel,
            vol.Optional(CONF_NIGHT_SENSORS, description=_sv(values, CONF_NIGHT_SENSORS)): sensor_sel,
            vol.Optional(CONF_DELAYED_SENSORS, description=_sv(values, CONF_DELAYED_SENSORS)): sensor_sel,
        }
    )


def schema_outputs(values: dict[str, Any]) -> vol.Schema:
    """Frage 2: Welche Sirene und welches Licht?"""
    return vol.Schema(
        {
            vol.Optional(CONF_SIRENS, description=_sv(values, CONF_SIRENS)): _entities(
                ["siren", "switch", "input_boolean", "script"]
            ),
            vol.Optional(CONF_ALARM_LIGHTS, description=_sv(values, CONF_ALARM_LIGHTS)): _entities("light"),
        }
    )


def schema_notify(hass: HomeAssistant, values: dict[str, Any]) -> vol.Schema:
    """Frage 3: Wer bekommt Meldungen?"""
    current = values.get(CONF_NOTIFY_SERVICES) or []
    return vol.Schema(
        {
            vol.Optional(CONF_NOTIFY_SERVICES, description=_sv(values, CONF_NOTIFY_SERVICES)): SelectSelector(
                SelectSelectorConfig(
                    options=_notify_options(hass, current),
                    multiple=True,
                    custom_value=True,
                    mode=SelectSelectorMode.DROPDOWN,
                )
            ),
            vol.Required(CONF_CRITICAL, default=_def(values, CONF_CRITICAL)): BooleanSelector(),
        }
    )


def schema_automation(values: dict[str, Any]) -> vol.Schema:
    """Frage 4: Automatisch scharf?"""
    return vol.Schema(
        {
            vol.Optional(CONF_PERSONS, description=_sv(values, CONF_PERSONS)): _entities(
                ["person", "device_tracker"]
            ),
            vol.Required(AUTO_KEY, default=bool(values.get(AUTO_KEY, True))): BooleanSelector(),
            vol.Required(CONF_NIGHT_AUTO, default=_def(values, CONF_NIGHT_AUTO)): BooleanSelector(),
            vol.Required(CONF_NIGHT_START, default=_def(values, CONF_NIGHT_START)): TimeSelector(),
            vol.Required(CONF_NIGHT_END, default=_def(values, CONF_NIGHT_END)): TimeSelector(),
        }
    )


def schema_pin(values: dict[str, Any]) -> vol.Schema:
    """Frage 5: PIN?"""
    return vol.Schema(
        {
            vol.Optional(CONF_CODE, description=_sv(values, CONF_CODE)): TextSelector(
                TextSelectorConfig(type=TextSelectorType.PASSWORD)
            ),
        }
    )


def _clean(user_input: dict[str, Any], schema_keys: list[str]) -> dict[str, Any]:
    """Nicht ausgefüllte optionale Felder explizit leeren."""
    data = dict(user_input)
    for key in schema_keys:
        if key not in data:
            data[key] = [] if isinstance(DEFAULTS.get(key), list) else (
                "" if key == CONF_CODE else None
            )
    return data


def _validate_code(data: dict[str, Any]) -> dict[str, str]:
    code = (data.get(CONF_CODE) or "").strip()
    if code and len(code) < 4:
        return {CONF_CODE: "code_too_short"}
    return {}


def _sensors(data: dict[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
    """Leere Nacht-Liste = dieselben Sensoren wie Unterwegs. Verzögerte Sensoren müssen überwacht sein."""
    away = list(data.get(CONF_AWAY_SENSORS) or [])
    if not away:
        return data, {"base": "no_sensors"}
    night = list(data.get(CONF_NIGHT_SENSORS) or []) or list(away)
    data[CONF_NIGHT_SENSORS] = night
    watched = set(away) | set(night)
    data[CONF_DELAYED_SENSORS] = [e for e in data.get(CONF_DELAYED_SENSORS) or [] if e in watched]
    return data, {}


def _automation(data: dict[str, Any]) -> dict[str, Any]:
    """„Automatisch scharf?“ ist der Startwert des Schalters „Anwesenheits-Automatik“."""
    data = dict(data)
    data[AUTO_KEY] = bool(data.get(AUTO_KEY, True))
    data[CONF_AUTO_ARM] = True
    data[CONF_AUTO_DISARM] = True
    return data


def _keys(schema: vol.Schema) -> list[str]:
    return [str(k) for k in schema.schema]


class SafeHomeConfigFlow(ConfigFlow, domain=DOMAIN):
    """Einrichtung mit fünf Fragen – alles Weitere später auf der Safe-Home-Seite."""

    VERSION = 1

    def __init__(self) -> None:
        self._data: dict[str, Any] = {}
        self._title: str = NAME

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """1/5 – Welche Sensoren?"""
        errors: dict[str, str] = {}
        schema = schema_sensors({**self._data, CONF_NAME: self._title}, with_name=True)
        if user_input is not None:
            data = _clean(user_input, _keys(schema))
            self._title = (data.pop(CONF_NAME, None) or NAME).strip() or NAME
            data[CONF_MAIN_AREA] = clean_main_area(data.get(CONF_MAIN_AREA))
            data, errors = _sensors(data)
            if not errors:
                self._data.update(data)
                return await self.async_step_outputs()
        return self.async_show_form(step_id="user", data_schema=schema, errors=errors)

    async def async_step_outputs(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """2/5 – Welche Sirene und welches Licht?"""
        schema = schema_outputs(self._data)
        if user_input is not None:
            self._data.update(_clean(user_input, _keys(schema)))
            return await self.async_step_notify()
        return self.async_show_form(step_id="outputs", data_schema=schema)

    async def async_step_notify(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """3/5 – Wer bekommt Meldungen?"""
        schema = schema_notify(self.hass, self._data)
        if user_input is not None:
            self._data.update(_clean(user_input, _keys(schema)))
            return await self.async_step_automation()
        return self.async_show_form(step_id="notify", data_schema=schema)

    async def async_step_automation(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """4/5 – Automatisch scharf?"""
        schema = schema_automation(self._data)
        if user_input is not None:
            self._data.update(_automation(_clean(user_input, _keys(schema))))
            return await self.async_step_pin()
        return self.async_show_form(step_id="automation", data_schema=schema)

    async def async_step_pin(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """5/5 – PIN?"""
        schema = schema_pin(self._data)
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input, _keys(schema))
            data[CONF_CODE] = (data.get(CONF_CODE) or "").strip()
            errors = _validate_code(data)
            if not errors:
                self._data.update(data)
                return self.async_create_entry(title=self._title, data={}, options=self._data)
        return self.async_show_form(step_id="pin", data_schema=schema, errors=errors)

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return SafeHomeOptionsFlow()


class SafeHomeOptionsFlow(OptionsFlow):
    """Die fünf Fragen der Einrichtung nachträglich ändern. Alles Weitere auf der Safe-Home-Seite."""

    @property
    def _values(self) -> dict[str, Any]:
        return dict(self.config_entry.options)

    def _save(self, data: dict[str, Any]) -> ConfigFlowResult:
        merged = {**self._values, **data}
        return self.async_create_entry(title="", data=merged)

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        return self.async_show_menu(
            step_id="init",
            menu_options=["sensors", "outputs", "notify", "automation", "pin"],
        )

    async def async_step_sensors(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        schema = schema_sensors(self._values)
        errors: dict[str, str] = {}
        if user_input is not None:
            data, errors = _sensors(_clean(user_input, _keys(schema)))
            if not errors:
                return self._save(data)
        return self.async_show_form(step_id="sensors", data_schema=schema, errors=errors)

    async def async_step_outputs(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        schema = schema_outputs(self._values)
        if user_input is not None:
            return self._save(_clean(user_input, _keys(schema)))
        return self.async_show_form(step_id="outputs", data_schema=schema)

    async def async_step_notify(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        schema = schema_notify(self.hass, self._values)
        if user_input is not None:
            return self._save(_clean(user_input, _keys(schema)))
        return self.async_show_form(step_id="notify", data_schema=schema)

    async def async_step_automation(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        values = dict(self._values)
        ctrl = getattr(self.config_entry, "runtime_data", None)
        if ctrl is not None:
            values[AUTO_KEY] = bool(ctrl.auto_mode)
            values[CONF_NIGHT_AUTO] = bool(ctrl.night_auto)
        schema = schema_automation(values)
        if user_input is not None:
            data = _automation(_clean(user_input, _keys(schema)))
            if ctrl is not None:
                # Die Schalter „Anwesenheits-Automatik“ und „Nacht-Automatik“ direkt mitschalten
                ctrl.set_auto_mode(data[AUTO_KEY])
                ctrl.set_night_auto(bool(data.get(CONF_NIGHT_AUTO)))
            return self._save(data)
        return self.async_show_form(step_id="automation", data_schema=schema)

    async def async_step_pin(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        schema = schema_pin(self._values)
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input, _keys(schema))
            data[CONF_CODE] = (data.get(CONF_CODE) or "").strip()
            errors = _validate_code(data)
            if not errors:
                return self._save(data)
        return self.async_show_form(step_id="pin", data_schema=schema, errors=errors)
