<html>
  <head>
    <title>PayFlow – Eureka Dashboard</title>
    <link rel="stylesheet" href="eureka/css/wro.css">
    <style>
      /* ═══════════════════════════════════════════════
         PayFlow Dark Theme for Eureka Dashboard
         ═══════════════════════════════════════════════ */

      /* ── Base ── */
      *, *::before, *::after { box-sizing: border-box; }

      html, body {
        background-color: #0d1117 !important;
        color: #e6edf3 !important;
        font-family: 'Segoe UI', system-ui, -apple-system, sans-serif !important;
      }

      /* ── Links ── */
      a { color: #58a6ff !important; }
      a:hover { color: #79c0ff !important; text-decoration: underline; }

      /* ── Headings ── */
      h1, h2, h3, h4, h5, h6 {
        color: #e6edf3 !important;
        font-weight: 600;
      }
      h1 { font-size: 1.6rem; border-bottom: 1px solid #21262d; padding-bottom: .5rem; margin-top: 1.5rem; }
      h2 { font-size: 1.25rem; }

      /* ── Navbar ── */
      .navbar, .navbar-default {
        background-color: #161b22 !important;
        border-bottom: 1px solid #30363d !important;
        box-shadow: 0 1px 8px rgba(0,0,0,.45) !important;
      }
      .navbar-brand, .navbar-default .navbar-brand {
        color: #58a6ff !important;
        font-size: 1.2rem;
        font-weight: 700;
        letter-spacing: .5px;
      }
      .navbar-brand:hover { color: #79c0ff !important; }
      .navbar-default .navbar-nav > li > a {
        color: #8b949e !important;
      }
      .navbar-default .navbar-nav > li > a:hover,
      .navbar-default .navbar-nav > .active > a {
        color: #e6edf3 !important;
        background-color: #21262d !important;
      }
      .navbar-default .navbar-nav > .open > a,
      .navbar-default .navbar-nav > .open > a:hover {
        background-color: #21262d !important;
        color: #e6edf3 !important;
      }
      .navbar-toggle { border-color: #30363d !important; }
      .navbar-toggle .icon-bar { background-color: #8b949e !important; }

      /* ── Dropdown ── */
      .dropdown-menu {
        background-color: #161b22 !important;
        border: 1px solid #30363d !important;
        box-shadow: 0 8px 24px rgba(0,0,0,.5) !important;
      }
      .dropdown-menu > li > a {
        color: #e6edf3 !important;
      }
      .dropdown-menu > li > a:hover {
        background-color: #21262d !important;
        color: #58a6ff !important;
      }

      /* ── Container / Page ── */
      .container-wrapper {
        background-color: #0d1117 !important;
        min-height: 100vh;
      }
      .container { max-width: 1140px; }

      /* ── Panels ── */
      .panel {
        background-color: #161b22 !important;
        border: 1px solid #30363d !important;
        border-radius: 8px !important;
        box-shadow: 0 2px 12px rgba(0,0,0,.4) !important;
      }
      .panel-heading {
        background-color: #21262d !important;
        border-bottom: 1px solid #30363d !important;
        color: #e6edf3 !important;
        border-radius: 8px 8px 0 0 !important;
        font-weight: 600;
        padding: 10px 16px;
      }
      .panel-body { color: #e6edf3 !important; padding: 16px; }
      .panel-default { border-color: #30363d !important; }
      .panel-default > .panel-heading { background-color: #21262d !important; color: #e6edf3 !important; }

      /* ── Tables ── */
      table, .table {
        color: #e6edf3 !important;
        border-color: #30363d !important;
      }
      .table > thead > tr > th {
        background-color: #161b22 !important;
        color: #8b949e !important;
        border-bottom: 2px solid #30363d !important;
        font-size: .78rem;
        text-transform: uppercase;
        letter-spacing: .6px;
      }
      .table > tbody > tr > td {
        border-top: 1px solid #21262d !important;
        vertical-align: middle;
        padding: 10px 12px;
      }
      .table > tbody > tr:hover > td {
        background-color: #161b22 !important;
      }
      .table-striped > tbody > tr:nth-of-type(odd) > td {
        background-color: #161b22 !important;
      }
      .table-striped > tbody > tr:nth-of-type(even) > td {
        background-color: #0d1117 !important;
      }
      .table-bordered, .table-bordered > thead > tr > th,
      .table-bordered > tbody > tr > td {
        border-color: #30363d !important;
      }
      .table-hover > tbody > tr:hover { background-color: #1c2128 !important; }

      /* ── Status badges ── */
      .status-UP, .up, td[style*="color:red"] { color: #3fb950 !important; font-weight: 700; }
      .status-DOWN, .down { color: #f85149 !important; font-weight: 700; }
      .status-STARTING { color: #d29922 !important; font-weight: 700; }
      .status-OUT_OF_SERVICE { color: #8b949e !important; font-weight: 700; }

      /* Eureka uses inline red color for DOWN rows — override it */
      tr[style*="color:red"] td, td[style*="color:red"] {
        color: #f85149 !important;
      }
      tr[style*="color:red"] { background-color: rgba(248, 81, 73, .08) !important; }

      /* ── Alerts ── */
      .alert { border-radius: 6px !important; border-width: 1px !important; }
      .alert-info {
        background-color: rgba(31, 111, 235, .15) !important;
        border-color: #1f6feb !important;
        color: #58a6ff !important;
      }
      .alert-warning {
        background-color: rgba(210, 153, 34, .15) !important;
        border-color: #9e6a03 !important;
        color: #d29922 !important;
      }
      .alert-danger {
        background-color: rgba(248, 81, 73, .15) !important;
        border-color: #da3633 !important;
        color: #f85149 !important;
      }
      .alert-success {
        background-color: rgba(63, 185, 80, .15) !important;
        border-color: #238636 !important;
        color: #3fb950 !important;
      }

      /* ── Buttons ── */
      .btn-default {
        background-color: #21262d !important;
        border-color: #30363d !important;
        color: #e6edf3 !important;
      }
      .btn-default:hover {
        background-color: #30363d !important;
        color: #e6edf3 !important;
      }

      /* ── Footer ── */
      footer, .footer {
        background-color: #161b22 !important;
        border-top: 1px solid #21262d !important;
        color: #8b949e !important;
        padding: 20px 0 !important;
        margin-top: 40px;
        text-align: center;
        font-size: .85rem;
      }
      footer p, .footer p { color: #8b949e !important; margin: 0; }

      /* ── Scrollbar (Webkit) ── */
      ::-webkit-scrollbar { width: 8px; height: 8px; }
      ::-webkit-scrollbar-track { background: #0d1117; }
      ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 4px; }
      ::-webkit-scrollbar-thumb:hover { background: #484f58; }

      /* ── Misc Bootstrap overrides ── */
      .well {
        background-color: #161b22 !important;
        border-color: #30363d !important;
        color: #e6edf3 !important;
        border-radius: 6px !important;
        box-shadow: none !important;
      }
      .dl-horizontal dt { color: #8b949e !important; }
      .dl-horizontal dd { color: #e6edf3 !important; }
      hr { border-color: #21262d !important; }
      code, pre {
        background-color: #161b22 !important;
        color: #79c0ff !important;
        border-color: #30363d !important;
        border-radius: 4px !important;
      }
    </style>
  </head>
  <body>
