/* @ds-bundle: {"format":3,"namespace":"AggregatorDesignSystem_a0cbb9","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Card","sourcePath":"components/data/Card.jsx"},{"name":"CardHeader","sourcePath":"components/data/Card.jsx"},{"name":"CardTitle","sourcePath":"components/data/Card.jsx"},{"name":"CardDescription","sourcePath":"components/data/Card.jsx"},{"name":"CardContent","sourcePath":"components/data/Card.jsx"},{"name":"DataValue","sourcePath":"components/data/DataValue.jsx"},{"name":"KpiStat","sourcePath":"components/data/KpiStat.jsx"},{"name":"Table","sourcePath":"components/data/Table.jsx"},{"name":"TableHeader","sourcePath":"components/data/Table.jsx"},{"name":"TableBody","sourcePath":"components/data/Table.jsx"},{"name":"TableRow","sourcePath":"components/data/Table.jsx"},{"name":"TableHead","sourcePath":"components/data/Table.jsx"},{"name":"TableCell","sourcePath":"components/data/Table.jsx"},{"name":"PspHealthDot","sourcePath":"components/domain/PspHealthDot.jsx"},{"name":"TxStatusBadge","sourcePath":"components/domain/TxStatusBadge.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Label","sourcePath":"components/forms/Label.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"2ee14bb1c049","components/core/Button.jsx":"15e0db0432b2","components/core/IconButton.jsx":"623f03e6340c","components/data/Card.jsx":"81aab01aad44","components/data/DataValue.jsx":"dae49e743e63","components/data/KpiStat.jsx":"15dc5e28f92e","components/data/Table.jsx":"0cb178a0cedf","components/domain/PspHealthDot.jsx":"ea48eee1e5d9","components/domain/TxStatusBadge.jsx":"9ea67e4c3057","components/forms/Checkbox.jsx":"a5bec4db1e72","components/forms/Input.jsx":"f7e0ed213d09","components/forms/Label.jsx":"efd21178dc17","components/forms/Select.jsx":"f5398b244946","components/forms/Switch.jsx":"a51e27db8b2e","components/navigation/Tabs.jsx":"a8745c63d6bb","ui_kits/admin/AdminViews.jsx":"dd54664a7c09","ui_kits/merchant/MerchantViews.jsx":"7d4aecb99f7a","ui_kits/psp/PspViews.jsx":"5b03b09cb33c","ui_kits/shared/Shell.jsx":"e703e3535389","ui_kits/shared/data.js":"f2efeb7dcbfc"},"inlinedExternals":[],"unexposedExports":[{"name":"shortId","sourcePath":"components/data/DataValue.jsx"}]} */

(() => {

const __ds_ns = (window.AggregatorDesignSystem_a0cbb9 = window.AggregatorDesignSystem_a0cbb9 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Badge — soft, low-noise status pill. Status variants map 1:1 to the design
  system status tokens (success / danger / warning / info / neutral). Tiny by
  design: 11px text, 6px radius, soft background + tinted foreground + hairline.
*/

const VARIANTS = {
  default: {
    bg: "hsl(var(--secondary))",
    fg: "hsl(var(--secondary-foreground))",
    bd: "transparent"
  },
  outline: {
    bg: "transparent",
    fg: "hsl(var(--foreground))",
    bd: "hsl(var(--border))"
  },
  success: {
    bg: "hsl(var(--status-success-soft))",
    fg: "hsl(var(--status-success-fg))",
    bd: "hsl(var(--status-success) / 0.2)",
    dot: "var(--status-success)"
  },
  danger: {
    bg: "hsl(var(--status-danger-soft))",
    fg: "hsl(var(--status-danger-fg))",
    bd: "hsl(var(--status-danger) / 0.2)",
    dot: "var(--status-danger)"
  },
  warning: {
    bg: "hsl(var(--status-warning-soft))",
    fg: "hsl(var(--status-warning-fg))",
    bd: "hsl(var(--status-warning) / 0.2)",
    dot: "var(--status-warning)"
  },
  info: {
    bg: "hsl(var(--status-info-soft))",
    fg: "hsl(var(--status-info-fg))",
    bd: "hsl(var(--status-info) / 0.2)",
    dot: "var(--status-info)"
  },
  neutral: {
    bg: "hsl(var(--status-neutral-soft))",
    fg: "hsl(var(--status-neutral-fg))",
    bd: "hsl(var(--status-neutral) / 0.2)",
    dot: "var(--status-neutral)"
  }
};
function Badge({
  variant = "default",
  dot = false,
  style,
  children,
  ...props
}) {
  const v = VARIANTS[variant] || VARIANTS.default;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.25rem",
      borderRadius: "var(--radius)",
      border: `1px solid ${v.bd}`,
      background: v.bg,
      color: v.fg,
      padding: "0.0625rem 0.375rem",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-2xs)",
      lineHeight: "1rem",
      fontWeight: "var(--weight-medium)",
      whiteSpace: "nowrap",
      ...style
    }
  }, props), dot && v.dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "0.375rem",
      height: "0.375rem",
      borderRadius: "var(--radius-full)",
      background: `hsl(${v.dot})`
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Button — primary action control for the aggregator back-office.
  Faithful to the shadcn (new-york) source: 32px default height, 6px radius,
  azure primary used sparingly. Styling is driven by CSS custom properties
  so it tracks the live theme (incl. .dark).
*/

const SIZES = {
  sm: {
    height: "var(--control-height-sm)",
    padding: "0 0.5rem",
    fontSize: "var(--text-xs)"
  },
  default: {
    height: "var(--control-height)",
    padding: "0 0.75rem",
    fontSize: "var(--text-sm)"
  },
  lg: {
    height: "2.25rem",
    padding: "0 1rem",
    fontSize: "var(--text-base)"
  },
  icon: {
    height: "var(--control-height)",
    width: "var(--control-height)",
    padding: 0
  }
};
const VARIANTS = {
  default: {
    background: "hsl(var(--primary))",
    color: "hsl(var(--primary-foreground))",
    border: "1px solid transparent"
  },
  destructive: {
    background: "hsl(var(--destructive))",
    color: "hsl(var(--destructive-foreground))",
    border: "1px solid transparent"
  },
  outline: {
    background: "hsl(var(--background))",
    color: "hsl(var(--foreground))",
    border: "1px solid hsl(var(--input))"
  },
  secondary: {
    background: "hsl(var(--secondary))",
    color: "hsl(var(--secondary-foreground))",
    border: "1px solid transparent"
  },
  ghost: {
    background: "transparent",
    color: "hsl(var(--foreground))",
    border: "1px solid transparent"
  },
  link: {
    background: "transparent",
    color: "hsl(var(--primary))",
    border: "1px solid transparent",
    textDecoration: "underline",
    textUnderlineOffset: "4px"
  }
};
const HOVER_BG = {
  default: "hsl(var(--primary) / 0.9)",
  destructive: "hsl(var(--destructive) / 0.9)",
  outline: "hsl(var(--muted))",
  secondary: "hsl(var(--secondary) / 0.8)",
  ghost: "hsl(var(--muted))",
  link: "transparent"
};
function Button({
  variant = "default",
  size = "default",
  disabled = false,
  type = "button",
  style,
  children,
  ...props
}) {
  const [hover, setHover] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.default;
  const s = SIZES[size] || SIZES.default;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.375rem",
      whiteSpace: "nowrap",
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--weight-medium)",
      lineHeight: 1,
      borderRadius: "var(--radius)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      transition: "background-color 120ms ease, color 120ms ease, border-color 120ms ease",
      ...s,
      ...v,
      ...(hover && !disabled ? {
        background: HOVER_BG[variant],
        ...(variant === "link" ? {} : {})
      } : null),
      ...style
    }
  }, props), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  IconButton — square, icon-only button for dense toolbars and table row actions.
  Pass an SVG/glyph as children. Defaults to ghost so it disappears into toolbars.
*/

const SIZES = {
  sm: "var(--control-height-sm)",
  /* 28px */
  default: "var(--control-height)" /* 32px */
};
const VARIANTS = {
  ghost: {
    background: "transparent",
    color: "hsl(var(--muted-foreground))",
    border: "1px solid transparent"
  },
  outline: {
    background: "hsl(var(--background))",
    color: "hsl(var(--foreground))",
    border: "1px solid hsl(var(--input))"
  }
};
function IconButton({
  variant = "ghost",
  size = "default",
  disabled = false,
  "aria-label": ariaLabel,
  style,
  children,
  ...props
}) {
  const [hover, setHover] = React.useState(false);
  const dim = SIZES[size] || SIZES.default;
  const v = VARIANTS[variant] || VARIANTS.ghost;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: dim,
      height: dim,
      borderRadius: "var(--radius)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      transition: "background-color 120ms ease, color 120ms ease",
      ...v,
      ...(hover && !disabled ? {
        background: "hsl(var(--muted))",
        color: "hsl(var(--foreground))"
      } : null),
      ...style
    }
  }, props), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Card — flat surface with hairline border and 6px radius. The back-office stays
  flat: a subtle shadow only, no heavy elevation. Compose with CardHeader,
  CardTitle, CardDescription, CardContent.
*/

function Card({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: "var(--radius)",
      border: "1px solid hsl(var(--border))",
      background: "hsl(var(--card))",
      color: "hsl(var(--card-foreground))",
      boxShadow: "var(--shadow-sm)",
      ...style
    }
  }, props), children);
}
function CardHeader({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "0.25rem",
      padding: "1rem",
      ...style
    }
  }, props), children);
}
function CardTitle({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-lg)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "var(--tracking-tight)",
      lineHeight: 1.2,
      ...style
    }
  }, props), children);
}
function CardDescription({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontSize: "var(--text-xs)",
      color: "hsl(var(--muted-foreground))",
      ...style
    }
  }, props), children);
}
function CardContent({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      padding: "1rem",
      paddingTop: 0,
      ...style
    }
  }, props), children);
}
Object.assign(__ds_scope, { Card, CardHeader, CardTitle, CardDescription, CardContent });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Card.jsx", error: String((e && e.message) || e) }); }

// components/data/DataValue.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  DataValue — monospaced, tabular value for IDs, amounts, hashes, addresses.
  Keeps columns aligned in dense tables. `shortId` truncates a UUID to the
  last 8 hex chars (the matcher convention used across cabinets).
*/

function DataValue({
  muted = false,
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      letterSpacing: "var(--tracking-tight)",
      fontSize: "var(--text-sm)",
      color: muted ? "hsl(var(--muted-foreground))" : "inherit",
      ...style
    }
  }, props), children);
}

// last 8 hex chars convention used in the matcher work
function shortId(uuid) {
  return String(uuid).replace(/-/g, "").slice(-8);
}
Object.assign(__ds_scope, { DataValue, shortId });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/DataValue.jsx", error: String((e && e.message) || e) }); }

// components/data/KpiStat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  KpiStat — compact metric tile for dashboard headers. Label (micro caps),
  a large monospaced value, and an optional delta with trend tint.
*/

function KpiStat({
  label,
  value,
  delta,
  trend = "flat",
  style,
  ...props
}) {
  const tint = trend === "up" ? "hsl(var(--status-success-fg))" : trend === "down" ? "hsl(var(--status-danger-fg))" : "hsl(var(--muted-foreground))";
  const arrow = trend === "up" ? "▲" : trend === "down" ? "▼" : "•";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "0.375rem",
      padding: "0.875rem 1rem",
      borderRadius: "var(--radius)",
      border: "1px solid hsl(var(--border))",
      background: "hsl(var(--card))",
      ...style
    }
  }, props), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-2xs)",
      fontWeight: "var(--weight-medium)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-wide)",
      color: "hsl(var(--muted-foreground))"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      fontSize: "var(--text-2xl)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "var(--tracking-tight)",
      lineHeight: 1,
      color: "hsl(var(--foreground))"
    }
  }, value), delta != null && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.25rem",
      fontSize: "var(--text-xs)",
      color: tint
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.625rem"
    }
  }, arrow), delta));
}
Object.assign(__ds_scope, { KpiStat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/KpiStat.jsx", error: String((e && e.message) || e) }); }

// components/data/Table.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Table — dense, scannable. 36px rows, zebra via muted, micro-caps uppercase
  heads, hairline row borders, hover tint. Tables are first-class here.
  Compose: Table > TableHeader/TableBody > TableRow > TableHead/TableCell.
  Put `num` on a TableCell/TableHead to right-align monospaced figures.
*/

function Table({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      overflow: "auto"
    }
  }, /*#__PURE__*/React.createElement("table", _extends({
    style: {
      width: "100%",
      borderCollapse: "collapse",
      captionSide: "bottom",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      ...style
    }
  }, props), children));
}
function TableHeader({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("thead", _extends({
    style: {
      background: "hsl(var(--muted) / 0.5)",
      ...style
    }
  }, props), children);
}
function TableBody({
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("tbody", _extends({
    style: style
  }, props), children);
}
function TableRow({
  selected = false,
  style,
  children,
  ...props
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("tr", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderBottom: "1px solid hsl(var(--border))",
      background: selected ? "hsl(var(--muted))" : hover ? "hsl(var(--muted) / 0.6)" : "transparent",
      transition: "background-color 80ms ease",
      ...style
    }
  }, props), children);
}
function TableHead({
  num = false,
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("th", _extends({
    style: {
      height: "var(--control-height)",
      padding: "0 0.625rem",
      textAlign: num ? "right" : "left",
      verticalAlign: "middle",
      fontSize: "var(--text-2xs)",
      fontWeight: "var(--weight-medium)",
      textTransform: "uppercase",
      letterSpacing: "var(--tracking-wide)",
      color: "hsl(var(--muted-foreground))",
      whiteSpace: "nowrap",
      ...style
    }
  }, props), children);
}
function TableCell({
  num = false,
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("td", _extends({
    style: {
      padding: "0.375rem 0.625rem",
      height: "var(--row-height)",
      verticalAlign: "middle",
      textAlign: num ? "right" : "left",
      ...(num ? {
        fontFamily: "var(--font-mono)",
        fontVariantNumeric: "tabular-nums",
        letterSpacing: "var(--tracking-tight)"
      } : null),
      ...style
    }
  }, props), children);
}
Object.assign(__ds_scope, { Table, TableHeader, TableBody, TableRow, TableHead, TableCell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Table.jsx", error: String((e && e.message) || e) }); }

// components/domain/PspHealthDot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  PspHealthDot — provider health indicator for PSP lists / monitoring.
  ok = working · degraded = slow/flaky issuance · down = failing/disabled.
  Optional label renders the word next to the dot.
*/

const TONE = {
  ok: "var(--status-success)",
  degraded: "var(--status-warning)",
  down: "var(--status-danger)"
};
const WORD = {
  ok: "OK",
  degraded: "Degraded",
  down: "Down"
};
function PspHealthDot({
  health = "ok",
  showLabel = false,
  style,
  ...props
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.375rem",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-xs)",
      color: "hsl(var(--muted-foreground))",
      ...style
    }
  }, props), /*#__PURE__*/React.createElement("span", {
    style: {
      width: "0.5rem",
      height: "0.5rem",
      borderRadius: "var(--radius-full)",
      background: `hsl(${TONE[health] || TONE.ok})`,
      boxShadow: `0 0 0 2px hsl(${TONE[health] || TONE.ok} / 0.18)`,
      flexShrink: 0
    }
  }), showLabel && WORD[health]);
}
Object.assign(__ds_scope, { PspHealthDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/PspHealthDot.jsx", error: String((e && e.message) || e) }); }

// components/domain/TxStatusBadge.jsx
try { (() => {
/*
  TxStatusBadge — single source of truth for transaction status → color.
  Vocabulary is fixed by the spec ("Статусы платежей"); do NOT invent new
  statuses or recolor existing ones. Reuse everywhere a status renders so
  colors never drift across Admin / Merchant / PSP cabinets.

  deposit:  ok → Успех (success) · declined → Отказ (danger) · queue → Очередь (neutral)
  payout:   sent_to_ps → Передан в ПС (info) · credited → Зачислен юзеру (success) · declined → Отказ (danger)
*/

const MAP = {
  deposit: {
    ok: {
      label: "Успех",
      variant: "success"
    },
    declined: {
      label: "Отказ",
      variant: "danger"
    },
    queue: {
      label: "Очередь",
      variant: "neutral"
    }
  },
  payout: {
    sent_to_ps: {
      label: "Передан в ПС",
      variant: "info"
    },
    credited: {
      label: "Зачислен юзеру",
      variant: "success"
    },
    declined: {
      label: "Отказ",
      variant: "danger"
    }
  }
};
function TxStatusBadge({
  direction,
  status
}) {
  const cfg = MAP[direction]?.[status] ?? {
    label: status,
    variant: "neutral"
  };
  return /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: cfg.variant,
    dot: true
  }, cfg.label);
}
Object.assign(__ds_scope, { TxStatusBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/domain/TxStatusBadge.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Checkbox — compact 16px box, azure when checked. Controlled or uncontrolled.
  Used heavily for table row selection and filter groups.
*/

function Checkbox({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...props
}) {
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : internal;
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(e.target.checked);
    onChange?.(e);
  };
  const box = /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "1rem",
      height: "1rem",
      flexShrink: 0,
      borderRadius: "var(--radius-sm)",
      border: `1px solid ${on ? "hsl(var(--primary))" : "hsl(var(--input))"}`,
      background: on ? "hsl(var(--primary))" : "hsl(var(--background))",
      color: "hsl(var(--primary-foreground))",
      transition: "background-color 100ms ease, border-color 100ms ease"
    }
  }, on && /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 12 12",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2.5 6.2l2.2 2.3L9.5 3.7",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })));
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.5rem",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "hsl(var(--foreground))",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: toggle,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, props)), box, label != null && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Input — 32px text field, 6px radius, hairline border, azure focus ring.
  Matches the codebase shadcn input. Use `mono` for IDs/amounts/addresses.
*/

function Input({
  mono = false,
  disabled = false,
  style,
  ...props
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled,
    onFocus: e => {
      setFocus(true);
      props.onFocus?.(e);
    },
    onBlur: e => {
      setFocus(false);
      props.onBlur?.(e);
    },
    style: {
      height: "var(--control-height)",
      width: "100%",
      borderRadius: "var(--radius)",
      border: "1px solid hsl(var(--input))",
      background: "hsl(var(--background))",
      color: "hsl(var(--foreground))",
      padding: "0 0.625rem",
      fontFamily: mono ? "var(--font-mono)" : "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontVariantNumeric: mono ? "tabular-nums" : "normal",
      boxShadow: "var(--shadow-sm)",
      outline: "none",
      transition: "box-shadow 120ms ease, border-color 120ms ease",
      opacity: disabled ? 0.5 : 1,
      cursor: disabled ? "not-allowed" : "text",
      ...(focus ? {
        borderColor: "hsl(var(--ring))",
        boxShadow: "0 0 0 var(--ring-width) hsl(var(--ring) / 0.35)"
      } : null),
      ...style
    }
  }, props));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Label.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Label — 12px medium, muted. Pair with form controls. Use `required` to
  append a subtle azure asterisk.
*/

function Label({
  required = false,
  style,
  children,
  ...props
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.1875rem",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-medium)",
      color: "hsl(var(--muted-foreground))",
      ...style
    }
  }, props), children, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "hsl(var(--primary))"
    }
  }, "*"));
}
Object.assign(__ds_scope, { Label });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Label.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Select — native <select> themed to match Input. 32px, hairline, azure focus.
  Native is intentional: dense back-office, keyboard-friendly, zero deps.
*/

function Select({
  disabled = false,
  style,
  children,
  ...props
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "inline-flex",
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      appearance: "none",
      WebkitAppearance: "none",
      height: "var(--control-height)",
      width: "100%",
      borderRadius: "var(--radius)",
      border: "1px solid hsl(var(--input))",
      background: "hsl(var(--background))",
      color: "hsl(var(--foreground))",
      padding: "0 1.75rem 0 0.625rem",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      boxShadow: "var(--shadow-sm)",
      outline: "none",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      transition: "box-shadow 120ms ease, border-color 120ms ease",
      ...(focus ? {
        borderColor: "hsl(var(--ring))",
        boxShadow: "0 0 0 var(--ring-width) hsl(var(--ring) / 0.35)"
      } : null),
      ...style
    }
  }, props), children), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      right: "0.5rem",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "hsl(var(--muted-foreground))",
      fontSize: "0.625rem"
    }
  }, "\u25BE"));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Switch — 32×18 toggle. Use for binary settings (PSP enabled, auto-payout).
  Azure track when on. Controlled or uncontrolled.
*/

function Switch({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  id,
  style,
  ...props
}) {
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : internal;
  const toggle = e => {
    if (disabled) return;
    if (!isControlled) setInternal(e.target.checked);
    onChange?.(e);
  };
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: "inline-flex",
      alignItems: "center",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    type: "checkbox",
    checked: on,
    disabled: disabled,
    onChange: toggle,
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, props)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: "2rem",
      height: "1.125rem",
      borderRadius: "var(--radius-full)",
      background: on ? "hsl(var(--primary))" : "hsl(var(--input))",
      transition: "background-color 140ms ease",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "0.125rem",
      left: on ? "calc(100% - 0.875rem - 0.125rem)" : "0.125rem",
      width: "0.875rem",
      height: "0.875rem",
      borderRadius: "var(--radius-full)",
      background: "#fff",
      boxShadow: "var(--shadow-sm)",
      transition: "left 140ms cubic-bezier(0.4,0,0.2,1)"
    }
  })));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Tabs — segmented control on a muted track; active tab lifts to a white card.
  Controlled or uncontrolled. Used for view switching (Deposits / Payouts) and
  cabinet sub-navigation.

  Usage:
    <Tabs defaultValue="deposits" items={[
      { value: "deposits", label: "Deposits" },
      { value: "payouts",  label: "Payouts" },
    ]} onValueChange={fn} />
*/

function Tabs({
  items = [],
  value,
  defaultValue,
  onValueChange,
  style,
  ...props
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = v => {
    if (value === undefined) setInternal(v);
    onValueChange?.(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: "inline-flex",
      alignItems: "center",
      height: "var(--control-height)",
      padding: "0.125rem",
      gap: "0.125rem",
      borderRadius: "var(--radius)",
      background: "hsl(var(--muted))",
      ...style
    }
  }, props), items.map(it => {
    const on = it.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => select(it.value),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.375rem",
        height: "calc(var(--control-height) - 0.25rem)",
        padding: "0 0.625rem",
        border: "none",
        borderRadius: "var(--radius-md)",
        background: on ? "hsl(var(--background))" : "transparent",
        color: on ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
        boxShadow: on ? "var(--shadow-sm)" : "none",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-xs)",
        fontWeight: "var(--weight-medium)",
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "background-color 120ms ease, color 120ms ease"
      }
    }, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-2xs)",
        color: on ? "hsl(var(--muted-foreground))" : "hsl(var(--muted-foreground))"
      }
    }, it.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/admin/AdminViews.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Admin cabinet views — Transactions, PSPs, Settlement.
  Composes the DS primitives from the compiled bundle namespace.
  Exports views to window for index.html.
*/
const DS = () => window.AggregatorDesignSystem_a0cbb9;
function FilterBar({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 10,
      marginBottom: 12,
      flexWrap: "wrap"
    }
  }, children);
}
function Field({
  label,
  children,
  width = 200
}) {
  const {
    Label
  } = DS();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      width
    }
  }, /*#__PURE__*/React.createElement(Label, null, label), children);
}
function TransactionsView() {
  const {
    Tabs,
    Input,
    Select,
    Button,
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
    DataValue,
    TxStatusBadge,
    Badge
  } = DS();
  const [dir, setDir] = React.useState("deposit");
  const rows = window.AGG_DATA.TX.filter(t => t.dir === dir);
  const depCount = window.AGG_DATA.TX.filter(t => t.dir === "deposit").length;
  const payCount = window.AGG_DATA.TX.filter(t => t.dir === "payout").length;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: dir,
    onValueChange: setDir,
    items: [{
      value: "deposit",
      label: "Deposits",
      count: depCount
    }, {
      value: "payout",
      label: "Payouts",
      count: payCount
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm"
  }, "Export CSV"), /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Apply filters"))), /*#__PURE__*/React.createElement(FilterBar, null, /*#__PURE__*/React.createElement(Field, {
    label: "Search",
    width: 240
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "ID, method, merchant\u2026"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Merchant",
    width: 150
  }, /*#__PURE__*/React.createElement(Select, {
    defaultValue: "all"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All"), /*#__PURE__*/React.createElement("option", null, "1X"), /*#__PURE__*/React.createElement("option", null, "Melbet"))), /*#__PURE__*/React.createElement(Field, {
    label: "PSP",
    width: 170
  }, /*#__PURE__*/React.createElement(Select, {
    defaultValue: "all"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "All PSPs"), window.AGG_DATA.PSPS.map(p => /*#__PURE__*/React.createElement("option", {
    key: p.name
  }, p.name)))), /*#__PURE__*/React.createElement(Field, {
    label: "Status",
    width: 150
  }, /*#__PURE__*/React.createElement(Select, {
    defaultValue: "all"
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "Any status"), /*#__PURE__*/React.createElement("option", null, "\u0423\u0441\u043F\u0435\u0445"), /*#__PURE__*/React.createElement("option", null, "\u041E\u0447\u0435\u0440\u0435\u0434\u044C"), /*#__PURE__*/React.createElement("option", null, "\u041E\u0442\u043A\u0430\u0437")))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid hsl(var(--border))",
      borderRadius: "var(--radius)",
      overflow: "hidden",
      background: "hsl(var(--card))"
    }
  }, /*#__PURE__*/React.createElement(Table, null, /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableRow, null, /*#__PURE__*/React.createElement(TableHead, null, "Time"), /*#__PURE__*/React.createElement(TableHead, null, "Txn"), /*#__PURE__*/React.createElement(TableHead, null, "Merchant"), /*#__PURE__*/React.createElement(TableHead, null, "PSP"), /*#__PURE__*/React.createElement(TableHead, null, "Method"), /*#__PURE__*/React.createElement(TableHead, null, "Status"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Amount, \u20BD"))), /*#__PURE__*/React.createElement(TableBody, null, rows.map(r => /*#__PURE__*/React.createElement(TableRow, {
    key: r.id
  }, /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, {
    muted: true
  }, r.time)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, null, r.id)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, r.merchant)), /*#__PURE__*/React.createElement(TableCell, null, r.psp), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, {
    muted: true
  }, r.method)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(TxStatusBadge, {
    direction: r.dir,
    status: r.st
  })), /*#__PURE__*/React.createElement(TableCell, {
    num: true
  }, r.amt))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "8px 12px",
      borderTop: "1px solid hsl(var(--border))",
      fontSize: 12,
      color: "hsl(var(--muted-foreground))"
    }
  }, /*#__PURE__*/React.createElement("span", null, rows.length, " of ", dir === "deposit" ? "12 840" : "3 120", " transactions"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm"
  }, "Prev"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm"
  }, "Next")))));
}
function PspsView() {
  const {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
    DataValue,
    PspHealthDot,
    Switch,
    Badge,
    Button
  } = DS();
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "hsl(var(--muted-foreground))"
    }
  }, "14 providers \xB7 scoring drives routing priority"), /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Add PSP")), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid hsl(var(--border))",
      borderRadius: "var(--radius)",
      overflow: "hidden",
      background: "hsl(var(--card))"
    }
  }, /*#__PURE__*/React.createElement(Table, null, /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableRow, null, /*#__PURE__*/React.createElement(TableHead, null, "Provider"), /*#__PURE__*/React.createElement(TableHead, null, "Type"), /*#__PURE__*/React.createElement(TableHead, null, "Health"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Priority"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Success rate"), /*#__PURE__*/React.createElement(TableHead, null, "Enabled"))), /*#__PURE__*/React.createElement(TableBody, null, window.AGG_DATA.PSPS.map(p => /*#__PURE__*/React.createElement(TableRow, {
    key: p.name
  }, /*#__PURE__*/React.createElement(TableCell, {
    style: {
      fontWeight: 500
    }
  }, p.name), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, p.type)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(PspHealthDot, {
    health: p.health,
    showLabel: true
  })), /*#__PURE__*/React.createElement(TableCell, {
    num: true
  }, p.priority), /*#__PURE__*/React.createElement(TableCell, {
    num: true,
    style: {
      color: p.success < 60 ? "hsl(var(--status-danger-fg))" : p.success < 90 ? "hsl(var(--status-warning-fg))" : "inherit"
    }
  }, p.success.toFixed(1), "%"), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(Switch, {
    defaultChecked: p.health !== "down"
  }))))))));
}
function SettlementView() {
  const {
    KpiStat,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
    DataValue,
    Badge,
    Button
  } = DS();
  const rows = [{
    m: "1X",
    gross: "22 480 200.00",
    fees: "674 406.00",
    net: "21 805 794.00",
    st: "ready"
  }, {
    m: "Melbet",
    gross: "18 800 740.00",
    fees: "564 022.20",
    net: "18 236 717.80",
    st: "pending"
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 12,
      marginBottom: 16
    }
  }, window.AGG_DATA.KPIS_ADMIN.map(k => /*#__PURE__*/React.createElement(KpiStat, _extends({
    key: k.label
  }, k)))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    style: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CardTitle, null, "Settlement \u2014 today"), /*#__PURE__*/React.createElement(CardDescription, null, "Net payable per merchant \xB7 cut-off 18:00 UTC")), /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Run settlement")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement(Table, null, /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableRow, null, /*#__PURE__*/React.createElement(TableHead, null, "Merchant"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Gross, \u20BD"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Fees, \u20BD"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Net payout, \u20BD"), /*#__PURE__*/React.createElement(TableHead, null, "State"))), /*#__PURE__*/React.createElement(TableBody, null, rows.map(r => /*#__PURE__*/React.createElement(TableRow, {
    key: r.m
  }, /*#__PURE__*/React.createElement(TableCell, {
    style: {
      fontWeight: 500
    }
  }, r.m), /*#__PURE__*/React.createElement(TableCell, {
    num: true
  }, r.gross), /*#__PURE__*/React.createElement(TableCell, {
    num: true,
    style: {
      color: "hsl(var(--muted-foreground))"
    }
  }, r.fees), /*#__PURE__*/React.createElement(TableCell, {
    num: true,
    style: {
      fontWeight: 600
    }
  }, r.net), /*#__PURE__*/React.createElement(TableCell, null, r.st === "ready" ? /*#__PURE__*/React.createElement(Badge, {
    variant: "success",
    dot: true
  }, "ready") : /*#__PURE__*/React.createElement(Badge, {
    variant: "neutral",
    dot: true
  }, "pending")))))))));
}
Object.assign(window, {
  AdminTransactionsView: TransactionsView,
  AdminPspsView: PspsView,
  AdminSettlementView: SettlementView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/admin/AdminViews.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant/MerchantViews.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  Merchant cabinet views — Dashboard, Transactions, Available PSPs.
  Per-brand view (e.g. 1X). Composes DS primitives from the bundle.
*/
const MDS = () => window.AggregatorDesignSystem_a0cbb9;
function VolumeChart() {
  // lightweight CSS column chart — deposits vs payouts over 14 days
  const days = [62, 58, 71, 66, 80, 74, 90, 84, 78, 88, 95, 82, 91, 99];
  const pay = [30, 28, 34, 31, 40, 36, 44, 41, 38, 43, 47, 40, 45, 49];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 6,
      height: 120,
      padding: "4px 2px"
    }
  }, days.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      gap: 2,
      height: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: `${d}%`,
      background: "hsl(var(--primary))",
      borderRadius: "2px 2px 0 0"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: `${pay[i] * 0.6}%`,
      background: "hsl(var(--primary) / 0.3)",
      borderRadius: "0 0 2px 2px"
    }
  }))));
}
function MerchantDashboard() {
  const {
    KpiStat,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
    DataValue,
    TxStatusBadge,
    Badge
  } = MDS();
  const recent = window.AGG_DATA.TX.filter(t => t.merchant === "1X").slice(0, 6);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 12,
      marginBottom: 16
    }
  }, window.AGG_DATA.KPIS_MERCHANT.map(k => /*#__PURE__*/React.createElement(KpiStat, _extends({
    key: k.label
  }, k)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Volume \u2014 14 days"), /*#__PURE__*/React.createElement(CardDescription, null, "Deposits (solid) vs payouts (light), \u20BD")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement(VolumeChart, null))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Top PSPs"), /*#__PURE__*/React.createElement(CardDescription, null, "By approved volume")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, window.AGG_DATA.PSPS.slice(0, 4).map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      width: 92,
      fontWeight: 500
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 6,
      borderRadius: 99,
      background: "hsl(var(--muted))",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${p.success}%`,
      height: "100%",
      background: "hsl(var(--primary))"
    }
  })), /*#__PURE__*/React.createElement(DataValue, {
    muted: true,
    style: {
      fontSize: 12,
      width: 44,
      textAlign: "right"
    }
  }, p.success.toFixed(1), "%"))))))), /*#__PURE__*/React.createElement(Card, {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(CardHeader, {
    style: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(CardTitle, null, "Recent transactions"), /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, "1X")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement(Table, null, /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableRow, null, /*#__PURE__*/React.createElement(TableHead, null, "Time"), /*#__PURE__*/React.createElement(TableHead, null, "Txn"), /*#__PURE__*/React.createElement(TableHead, null, "PSP"), /*#__PURE__*/React.createElement(TableHead, null, "Status"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Amount, \u20BD"))), /*#__PURE__*/React.createElement(TableBody, null, recent.map(r => /*#__PURE__*/React.createElement(TableRow, {
    key: r.id
  }, /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, {
    muted: true
  }, r.time)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, null, r.id)), /*#__PURE__*/React.createElement(TableCell, null, r.psp), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(TxStatusBadge, {
    direction: r.dir,
    status: r.st
  })), /*#__PURE__*/React.createElement(TableCell, {
    num: true
  }, r.amt))))))));
}
function MerchantPsps() {
  const {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    PspHealthDot,
    Badge,
    DataValue,
    Button
  } = MDS();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 12
    }
  }, window.AGG_DATA.PSPS.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.name
  }, /*#__PURE__*/React.createElement(CardHeader, {
    style: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CardTitle, {
    style: {
      fontSize: 14
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, p.type))), /*#__PURE__*/React.createElement(PspHealthDot, {
    health: p.health
  })), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: ".04em",
      color: "hsl(var(--muted-foreground))"
    }
  }, "Success"), /*#__PURE__*/React.createElement(DataValue, {
    style: {
      fontSize: 18
    }
  }, p.success.toFixed(1), "%")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm",
    disabled: p.health === "down"
  }, p.health === "down" ? "Unavailable" : "Enable"))))));
}
Object.assign(window, {
  MerchantDashboard,
  MerchantPsps
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant/MerchantViews.jsx", error: String((e && e.message) || e) }); }

// ui_kits/psp/PspViews.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/*
  PSP cabinet views — Overview (own routed traffic + balances).
  Provider-facing. Composes DS primitives from the bundle.
*/
const PDS = () => window.AggregatorDesignSystem_a0cbb9;
function PspOverview() {
  const {
    KpiStat,
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
    DataValue,
    TxStatusBadge,
    Badge,
    Button
  } = PDS();
  const routed = window.AGG_DATA.TX.filter(t => t.psp === "CardPay RU").slice(0, 6);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 12,
      marginBottom: 16
    }
  }, window.AGG_DATA.KPIS_PSP.map(k => /*#__PURE__*/React.createElement(KpiStat, _extends({
    key: k.label
  }, k)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.6fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, null, /*#__PURE__*/React.createElement(CardTitle, null, "Balance"), /*#__PURE__*/React.createElement(CardDescription, null, "CardPay RU \xB7 settlement account")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: ".04em",
      color: "hsl(var(--muted-foreground))"
    }
  }, "Available"), /*#__PURE__*/React.createElement(DataValue, {
    style: {
      fontSize: 24,
      fontWeight: 600
    }
  }, "\u20BD 1 840 220.00")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: ".04em",
      color: "hsl(var(--muted-foreground))"
    }
  }, "Held"), /*#__PURE__*/React.createElement(DataValue, {
    muted: true,
    style: {
      fontSize: 15
    }
  }, "\u20BD 220 000.00")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: ".04em",
      color: "hsl(var(--muted-foreground))"
    }
  }, "Rolling reserve"), /*#__PURE__*/React.createElement(DataValue, {
    muted: true,
    style: {
      fontSize: 15
    }
  }, "\u20BD 412 050.00"))), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    style: {
      alignSelf: "flex-start"
    }
  }, "Request payout")))), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement(CardHeader, {
    style: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(CardTitle, null, "Routed to you"), /*#__PURE__*/React.createElement(Badge, {
    variant: "success",
    dot: true
  }, "healthy")), /*#__PURE__*/React.createElement(CardContent, null, /*#__PURE__*/React.createElement(Table, null, /*#__PURE__*/React.createElement(TableHeader, null, /*#__PURE__*/React.createElement(TableRow, null, /*#__PURE__*/React.createElement(TableHead, null, "Time"), /*#__PURE__*/React.createElement(TableHead, null, "Txn"), /*#__PURE__*/React.createElement(TableHead, null, "Merchant"), /*#__PURE__*/React.createElement(TableHead, null, "Status"), /*#__PURE__*/React.createElement(TableHead, {
    num: true
  }, "Amount, \u20BD"))), /*#__PURE__*/React.createElement(TableBody, null, routed.map(r => /*#__PURE__*/React.createElement(TableRow, {
    key: r.id
  }, /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, {
    muted: true
  }, r.time)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(DataValue, null, r.id)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, r.merchant)), /*#__PURE__*/React.createElement(TableCell, null, /*#__PURE__*/React.createElement(TxStatusBadge, {
    direction: r.dir,
    status: r.st
  })), /*#__PURE__*/React.createElement(TableCell, {
    num: true
  }, r.amt)))))))));
}
Object.assign(window, {
  PspOverview
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/psp/PspViews.jsx", error: String((e && e.message) || e) }); }

// ui_kits/shared/Shell.jsx
try { (() => {
/*
  Shared app shell for the aggregator cabinets — sidebar + topbar.
  Lucide icons (CDN) are rendered via data-lucide + lucide.createIcons().
  Exports Shell to window for kit scripts.
*/
const {
  useEffect,
  useRef
} = React;
function Icon({
  name,
  size = 16,
  color,
  strokeWidth = 2
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.lucide && ref.current) {
      ref.current.innerHTML = "";
      const el = document.createElement("i");
      el.setAttribute("data-lucide", name);
      ref.current.appendChild(el);
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          "stroke-width": strokeWidth,
          ...(color ? {
            stroke: color
          } : {})
        }
      });
    }
  }, [name, size, color, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: "inline-flex",
      alignItems: "center"
    }
  });
}
function Sidebar({
  brand,
  cabinet,
  nav,
  active,
  onNav
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 224,
      flexShrink: 0,
      height: "100%",
      background: "hsl(var(--card))",
      borderRight: "1px solid hsl(var(--border))",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 52,
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "0 16px",
      borderBottom: "1px solid hsl(var(--border))"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 6,
      background: "hsl(var(--primary))",
      color: "hsl(var(--primary-foreground))",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 13
    }
  }, "A"), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, brand), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "hsl(var(--muted-foreground))"
    }
  }, cabinet))), /*#__PURE__*/React.createElement("nav", {
    style: {
      padding: 8,
      display: "flex",
      flexDirection: "column",
      gap: 2,
      flex: 1
    }
  }, nav.map(item => {
    const on = item.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      onClick: () => onNav(item.id),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 9,
        height: 32,
        padding: "0 10px",
        border: "none",
        borderRadius: 6,
        cursor: "pointer",
        textAlign: "left",
        width: "100%",
        fontFamily: "var(--font-sans)",
        fontSize: 13,
        fontWeight: on ? 600 : 500,
        background: on ? "hsl(var(--primary) / 0.10)" : "transparent",
        color: on ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"
      },
      onMouseEnter: e => {
        if (!on) e.currentTarget.style.background = "hsl(var(--muted))";
      },
      onMouseLeave: e => {
        if (!on) e.currentTarget.style.background = "transparent";
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: item.icon,
      color: on ? "hsl(222 70% 48%)" : "hsl(215 14% 42%)"
    }), item.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 12,
      borderTop: "1px solid hsl(var(--border))",
      display: "flex",
      alignItems: "center",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: "50%",
      background: "hsl(var(--secondary))",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 11,
      fontWeight: 600,
      color: "hsl(var(--secondary-foreground))"
    }
  }, "OK"), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.15
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 500
    }
  }, "o.kuznetsov"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "hsl(var(--muted-foreground))"
    }
  }, "Risk ops"))));
}
function Topbar({
  title,
  subtitle,
  actions
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      height: 52,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      borderBottom: "1px solid hsl(var(--border))",
      background: "hsl(var(--card))"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.15
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "-0.01em"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "hsl(var(--muted-foreground))"
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "3px 9px",
      borderRadius: 6,
      border: "1px solid hsl(var(--status-success) / 0.25)",
      background: "hsl(var(--status-success-soft))",
      color: "hsl(var(--status-success-fg))",
      fontSize: 11,
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 99,
      background: "hsl(var(--status-success))"
    }
  }), "production"), actions));
}
function Shell({
  brand = "Aggregator",
  cabinet,
  nav,
  active,
  onNav,
  title,
  subtitle,
  actions,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      height: "100vh",
      width: "100%",
      overflow: "hidden",
      background: "hsl(var(--background))"
    }
  }, /*#__PURE__*/React.createElement(Sidebar, {
    brand: brand,
    cabinet: cabinet,
    nav: nav,
    active: active,
    onNav: onNav
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    title: title,
    subtitle: subtitle,
    actions: actions
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      overflow: "auto",
      padding: 20
    }
  }, children)));
}
Object.assign(window, {
  AggShell: Shell,
  AggIcon: Icon
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/shared/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/shared/data.js
try { (() => {
// Shared mock data for the aggregator cabinet UI kits.
// Plain globals (no modules) so kit scripts can read them directly.
window.AGG_DATA = function () {
  const PSPS = [{
    name: "CardPay RU",
    type: "Cards",
    health: "ok",
    priority: 1,
    success: 96.4
  }, {
    name: "CryptoGate",
    type: "Crypto",
    health: "ok",
    priority: 2,
    success: 98.1
  }, {
    name: "QiwiBridge",
    type: "Wallet",
    health: "degraded",
    priority: 3,
    success: 81.7
  }, {
    name: "SBP Direct",
    type: "SBP",
    health: "ok",
    priority: 1,
    success: 97.9
  }, {
    name: "P2P Hub",
    type: "P2P",
    health: "down",
    priority: 5,
    success: 42.3
  }];

  // direction: deposit | payout ; status per direction vocabulary
  const TX = [{
    id: "9f2ac41d",
    merchant: "1X",
    psp: "CardPay RU",
    method: "Visa •4921",
    dir: "deposit",
    st: "ok",
    amt: "12 480.00",
    time: "12:04:18"
  }, {
    id: "7b1de902",
    merchant: "Melbet",
    psp: "CryptoGate",
    method: "USDT TRC20",
    dir: "deposit",
    st: "queue",
    amt: "3 200.00",
    time: "12:03:51"
  }, {
    id: "a04c88fe",
    merchant: "1X",
    psp: "CardPay RU",
    method: "Visa •1180",
    dir: "payout",
    st: "sent_to_ps",
    amt: "55 000.00",
    time: "12:03:12"
  }, {
    id: "c7e21a55",
    merchant: "Melbet",
    psp: "QiwiBridge",
    method: "Qiwi •8842",
    dir: "deposit",
    st: "declined",
    amt: "980.00",
    time: "12:02:47"
  }, {
    id: "e1f9b730",
    merchant: "1X",
    psp: "CryptoGate",
    method: "USDT TRC20",
    dir: "payout",
    st: "credited",
    amt: "21 750.00",
    time: "12:02:09"
  }, {
    id: "0d4a7c61",
    merchant: "Melbet",
    psp: "SBP Direct",
    method: "SBP",
    dir: "deposit",
    st: "ok",
    amt: "8 000.00",
    time: "12:01:55"
  }, {
    id: "b3902fae",
    merchant: "1X",
    psp: "CardPay RU",
    method: "Visa •2207",
    dir: "deposit",
    st: "ok",
    amt: "1 500.00",
    time: "12:01:30"
  }, {
    id: "f5c1e088",
    merchant: "Melbet",
    psp: "P2P Hub",
    method: "P2P card",
    dir: "payout",
    st: "declined",
    amt: "14 300.00",
    time: "12:00:58"
  }, {
    id: "2a8be143",
    merchant: "1X",
    psp: "SBP Direct",
    method: "SBP",
    dir: "deposit",
    st: "ok",
    amt: "6 220.00",
    time: "12:00:22"
  }, {
    id: "8c0fd927",
    merchant: "Melbet",
    psp: "CryptoGate",
    method: "BTC",
    dir: "payout",
    st: "sent_to_ps",
    amt: "42 900.00",
    time: "11:59:47"
  }, {
    id: "44e9a1b0",
    merchant: "1X",
    psp: "QiwiBridge",
    method: "Qiwi •5510",
    dir: "deposit",
    st: "queue",
    amt: "2 750.00",
    time: "11:59:10"
  }, {
    id: "1f7c63da",
    merchant: "Melbet",
    psp: "CardPay RU",
    method: "Visa •7781",
    dir: "deposit",
    st: "declined",
    amt: "500.00",
    time: "11:58:42"
  }];
  const KPIS_MERCHANT = [{
    label: "Deposits 24h",
    value: "₽ 4.82M",
    delta: "+4.2%",
    trend: "up"
  }, {
    label: "Payouts 24h",
    value: "₽ 2.14M",
    delta: "+1.1%",
    trend: "up"
  }, {
    label: "Approval rate",
    value: "94.6%",
    delta: "+0.8pp",
    trend: "up"
  }, {
    label: "In queue",
    value: "312",
    delta: "-22",
    trend: "down"
  }];
  const KPIS_ADMIN = [{
    label: "Volume 24h",
    value: "₽ 38.6M",
    delta: "+6.0%",
    trend: "up"
  }, {
    label: "Active PSPs",
    value: "12 / 14",
    delta: "2 degraded",
    trend: "flat"
  }, {
    label: "Decline rate",
    value: "5.4%",
    delta: "+0.3pp",
    trend: "down"
  }, {
    label: "Settlement due",
    value: "₽ 9.20M",
    delta: "today 18:00",
    trend: "flat"
  }];
  const KPIS_PSP = [{
    label: "Routed 24h",
    value: "₽ 9.41M",
    delta: "+3.4%",
    trend: "up"
  }, {
    label: "Success rate",
    value: "96.4%",
    delta: "+0.2pp",
    trend: "up"
  }, {
    label: "Balance",
    value: "₽ 1.84M",
    delta: "available",
    trend: "flat"
  }, {
    label: "Open disputes",
    value: "3",
    delta: "-1",
    trend: "down"
  }];
  return {
    PSPS,
    TX,
    KPIS_MERCHANT,
    KPIS_ADMIN,
    KPIS_PSP
  };
}();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/shared/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.CardHeader = __ds_scope.CardHeader;

__ds_ns.CardTitle = __ds_scope.CardTitle;

__ds_ns.CardDescription = __ds_scope.CardDescription;

__ds_ns.CardContent = __ds_scope.CardContent;

__ds_ns.DataValue = __ds_scope.DataValue;

__ds_ns.KpiStat = __ds_scope.KpiStat;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.TableHeader = __ds_scope.TableHeader;

__ds_ns.TableBody = __ds_scope.TableBody;

__ds_ns.TableRow = __ds_scope.TableRow;

__ds_ns.TableHead = __ds_scope.TableHead;

__ds_ns.TableCell = __ds_scope.TableCell;

__ds_ns.PspHealthDot = __ds_scope.PspHealthDot;

__ds_ns.TxStatusBadge = __ds_scope.TxStatusBadge;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Label = __ds_scope.Label;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
