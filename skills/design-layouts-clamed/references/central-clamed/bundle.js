/* @ds-bundle: {"format":4,"namespace":"CentralCLAMED","components":[{"name":"Button"},{"name":"IconButton"},{"name":"TextField"},{"name":"Tag"},{"name":"StatusBadge"},{"name":"Tabs"},{"name":"Toast"},{"name":"Modal"},{"name":"ConfirmDialog"},{"name":"Card"},{"name":"DataTable"},{"name":"Pagination"},{"name":"SidebarNav"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  var PATHS = {
    grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    building: 'M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4',
    phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
    store: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
    sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
    bot: 'M12 8V4M8 8h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3zM9.5 14h.01M14.5 14h.01',
    trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    wrench: 'M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L3 11l8-8z',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01',
    card: 'M2 6h20v12H2zM2 10h20M6 15h4',
    edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6',
    close: 'M18 6L6 18M6 6l12 12',
    check: 'M20 6L9 17l-5-5',
    info: 'M12 16v-5M12 8h.01',
    alert: 'M12 8v5M12 16h.01',
    search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
    link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',
    layers: 'M12 2l10 5-10 5L2 7zM2 17l10 5 10-5M2 12l10 5 10-5',
    gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    chevronRight: 'M9 18l6-6-6-6',
    chevronLeft: 'M15 18l-6-6 6-6',
    star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z'
  };

  function Icon(props) {
    var d = PATHS[props.name] || PATHS.grid;
    return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: props.strokeWidth || 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: d }));
  }

  function Button(props) {
    var variant = props.variant || 'primary';
    return h('button', {
      type: props.type || 'button',
      className: cx('cc-btn', 'cc-btn-' + variant, props.size === 'lg' && 'cc-btn-lg', props.block && 'cc-btn-block', props.className),
      disabled: props.disabled, onClick: props.onClick
    }, props.icon ? h(Icon, { name: props.icon }) : null, props.children);
  }

  function IconButton(props) {
    var tone = props.tone || 'neutral';
    return h('button', {
      type: 'button', 'aria-label': props.label, title: props.label, onClick: props.onClick,
      className: cx('cc-iconbtn', tone === 'danger' && 'cc-iconbtn-danger', tone === 'plain' && 'cc-iconbtn-plain')
    }, h(Icon, { name: props.icon || 'edit' }));
  }

  var fieldSeq = 0;
  function TextField(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) { fieldSeq += 1; idRef.current = 'cc-field-' + fieldSeq; }
    var id = props.id || idRef.current;
    var control;
    if (props.children) {
      control = h('div', { className: 'cc-input', id: id }, props.children);
    } else if (props.multiline) {
      control = h('textarea', { id: id, className: 'cc-input', placeholder: props.placeholder, defaultValue: props.value, required: props.required, 'aria-invalid': props.error ? 'true' : undefined });
    } else {
      control = h('input', { id: id, className: 'cc-input', type: props.type || 'text', placeholder: props.placeholder, defaultValue: props.value, required: props.required, 'aria-invalid': props.error ? 'true' : undefined });
    }
    return h('div', { className: cx('cc-field', props.error && 'cc-field-error') },
      props.label ? h('label', { className: 'cc-field-label', htmlFor: id }, props.label, props.required ? h('span', { className: 'cc-field-req', 'aria-hidden': 'true' }, ' *') : null) : null,
      control,
      (props.error || props.hint) ? h('span', { className: 'cc-field-msg' }, props.error || props.hint) : null
    );
  }

  function Tag(props) {
    return h('span', { className: cx('cc-tag', props.variant === 'action' && 'cc-tag-action', props.variant === 'outline' && 'cc-tag-outline') },
      props.children,
      props.onRemove ? h('button', { type: 'button', 'aria-label': 'Remover ' + props.children, onClick: props.onRemove }, h(Icon, { name: 'close', strokeWidth: 2.4 })) : null);
  }

  function StatusBadge(props) {
    var active = props.status !== 'inactive';
    return h('span', { className: cx('cc-status', active ? 'cc-status-active' : 'cc-status-inactive') }, props.children || (active ? 'Ativo' : 'Inativo'));
  }

  function Tabs(props) {
    var items = props.items || [];
    var st = React.useState(props.active || 0);
    var cur = st[0], set = st[1];
    return h('div', { className: 'cc-tabs', role: 'tablist' }, items.map(function (it, i) {
      return h('button', { key: i, role: 'tab', type: 'button', className: 'cc-tab', 'aria-selected': i === cur ? 'true' : 'false', onClick: function () { set(i); if (props.onChange) props.onChange(i); } },
        it.icon ? h(Icon, { name: it.icon }) : null, it.label);
    }));
  }

  var TOAST_ICON = { success: 'check', info: 'info', warning: 'alert', danger: 'alert' };
  function Toast(props) {
    var type = props.type || 'success';
    return h('div', { className: cx('cc-toast', 'cc-toast-' + type), role: type === 'danger' || type === 'warning' ? 'alert' : 'status' },
      h('span', { className: 'cc-toast-icon' }, h(Icon, { name: TOAST_ICON[type], strokeWidth: 3 })),
      h('div', null, h('div', { className: 'cc-toast-title' }, props.title), props.message ? h('div', { className: 'cc-toast-msg' }, props.message) : null),
      h('span', { className: 'cc-toast-close' }, h(IconButton, { icon: 'close', tone: 'plain', label: 'Fechar', onClick: props.onClose })),
      h('span', { className: 'cc-toast-bar', 'aria-hidden': 'true' })
    );
  }

  function Modal(props) {
    return h('div', { className: 'cc-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': props.title },
      h('div', { className: 'cc-modal-head' }, h('h2', { className: 'cc-modal-title' }, props.title), h(IconButton, { icon: 'close', tone: 'plain', label: 'Fechar', onClick: props.onClose })),
      h('div', { className: 'cc-modal-body' }, props.children),
      h('div', { className: 'cc-modal-foot' },
        h(Button, { variant: 'secondary', onClick: props.onCancel }, props.cancelLabel || 'Cancelar'),
        h(Button, { variant: 'primary', onClick: props.onConfirm }, props.confirmLabel || 'Salvar'))
    );
  }

  function ConfirmDialog(props) {
    return h('div', { className: 'cc-confirm', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': props.title },
      h('div', { className: 'cc-confirm-mark', 'aria-hidden': 'true' }, h('div', null, h('span', null, h(Icon, { name: 'trash' })))),
      h('div', null, h('h2', { className: 'cc-confirm-title' }, props.title), props.description ? h('p', { className: 'cc-confirm-text' }, props.description) : null),
      h('div', { className: 'cc-confirm-actions' },
        h(Button, { variant: 'danger', size: 'lg', block: true, onClick: props.onConfirm }, props.confirmLabel || 'Excluir'),
        h(Button, { variant: 'secondary', size: 'lg', block: true, onClick: props.onCancel }, props.cancelLabel || 'Cancelar'))
    );
  }

  function Card(props) {
    return h('section', { className: 'cc-card' },
      (props.title || props.subtitle) ? h('header', { className: 'cc-card-head' },
        props.title ? h('h3', { className: 'cc-card-title' }, props.title) : null,
        props.subtitle ? h('p', { className: 'cc-card-sub' }, props.subtitle) : null) : null,
      props.children ? h('div', { className: props.flush ? null : 'cc-card-body' }, props.children) : null,
      props.footer ? h('footer', { className: 'cc-card-foot' }, props.footer) : null
    );
  }

  function DataTable(props) {
    var cols = props.columns || [];
    var rows = props.rows || [];
    return h('table', { className: 'cc-table' },
      h('thead', null, h('tr', null, cols.map(function (c, i) { return h('th', { key: i, style: c.width ? { width: c.width } : null }, c.label); }))),
      h('tbody', null, rows.map(function (r, ri) {
        return h('tr', { key: ri }, cols.map(function (c, ci) {
          var v = r[c.key];
          return h('td', { key: ci, className: c.strong ? 'cc-strong' : null }, typeof c.render === 'function' ? c.render(v, r) : v);
        }));
      }))
    );
  }

  function Pagination(props) {
    var total = props.total || 1, cur = props.current || 1, list = [];
    for (var i = 1; i <= total; i++) list.push(i);
    return h('nav', { className: 'cc-pages', 'aria-label': 'Paginação' },
      h('button', { className: 'cc-page cc-page-arrow', 'aria-label': 'Anterior', disabled: cur === 1 }, '‹'),
      list.map(function (n) { return h('button', { key: n, className: 'cc-page', 'aria-current': n === cur ? 'page' : undefined }, n); }),
      h('button', { className: 'cc-page cc-page-arrow', 'aria-label': 'Próxima', disabled: cur === total }, '›'));
  }

  var DEFAULT_NAV = [
    { group: 'Navegação', items: [{ label: 'Painel', icon: 'grid' }, { label: 'Departamentos', icon: 'building' }, { label: 'Telefones', icon: 'phone' }, { label: 'Lojas', icon: 'store' }] },
    { group: 'IA & Automação', items: [{ label: 'Atena', icon: 'sparkle' }, { label: 'Chat Global', icon: 'chat' }, { label: 'Agentes', icon: 'bot' }, { label: 'Monitoramento RPA', icon: 'trend' }, { label: 'Ferramentas', icon: 'wrench' }] },
    { group: 'Administração', items: [{ label: 'Gerenciamento', icon: 'users' }, { label: 'Banners', icon: 'image' }, { label: 'Créditos IA', icon: 'card' }] }
  ];

  function SidebarNav(props) {
    var sections = props.sections || DEFAULT_NAV;
    var active = props.active || 'Painel';
    var user = props.user;
    return h('nav', { className: 'cc-side', 'aria-label': 'Menu principal' },
      h('div', { className: 'cc-side-brand' }, h('span', { className: 'cc-side-dot', 'aria-hidden': 'true' }), h('b', null, 'Central'), h('span', null, 'CLAMED')),
      props.search === false ? null : h('div', { className: 'cc-side-search' }, h(Icon, { name: 'search' }), 'Pesquisar'),
      sections.map(function (s, si) {
        return h(React.Fragment, { key: si },
          h('div', { className: 'cc-side-group' }, s.group),
          s.items.map(function (it, ii) {
            return h('a', { key: ii, href: '#', className: 'cc-side-item', 'aria-current': it.label === active ? 'page' : undefined, onClick: function (e) { e.preventDefault(); } }, h(Icon, { name: it.icon }), it.label);
          }));
      }),
      user ? h('div', { className: 'cc-side-user' }, h('span', { className: 'cc-avatar' }, user.initials), h('div', null, h('b', null, user.name), h('small', null, user.role))) : null
    );
  }

  window.CentralCLAMED = Object.assign(window.CentralCLAMED || {}, {
    Icon: Icon, Button: Button, IconButton: IconButton, TextField: TextField, Tag: Tag, StatusBadge: StatusBadge,
    Tabs: Tabs, Toast: Toast, Modal: Modal, ConfirmDialog: ConfirmDialog, Card: Card, DataTable: DataTable,
    Pagination: Pagination, SidebarNav: SidebarNav
  });
})();
