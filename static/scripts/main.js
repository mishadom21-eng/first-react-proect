'use strict';

const rootContainer = document.querySelector('#root');
const el = React.createElement;

class NavbarBrand extends React.Component {
    render() {
        const { href = '#', text, src, alt = '', title, width, height } = this.props;
        const children = [];

        if (text) {
            children.push(text);
        }
        if (src) {
            children.push(
                el('img', {
                    key: 'logo-img',
                    src,
                    alt,
                    title: title || text || alt,
                    width,
                    height
                })
            );
        }

        return el('a', { className: 'navbar-brand', href }, ...children);
    }
}

class NavbarToggler extends React.Component {
    render() {
        const { targetId = 'navbarSupportedContent', label = 'Toggle navigation' } = this.props;
        return el(
            'button',
            {
                className: 'navbar-toggler',
                type: 'button',
                'data-bs-toggle': 'collapse',
                'data-bs-target': `#${targetId}`,
                'aria-controls': targetId,
                'aria-expanded': 'false',
                'aria-label': label
            },
            el('span', { className: 'navbar-toggler-icon' })
        );
    }
}

class NavItem extends React.Component {
    renderDropdown(id, label, items = []) {
        const menuChildren = items.map((item, idx) => {
            if (item.type === 'divider') {
                return el('li', { key: idx }, el('hr', { className: 'dropdown-divider' }));
            }
            return el(
                'li',
                { key: idx },
                el(
                    'a',
                    {
                        className: `dropdown-item${item.active ? ' active' : ''}${item.disabled ? ' disabled' : ''}`,
                        href: item.disabled ? undefined : (item.href || '#'),
                        onClick: item.onClick
                    },
                    item.label
                )
            );
        });

        return el(
            'li',
            { key: id, className: 'nav-item dropdown' },
            el(
                'a',
                {
                    className: 'nav-link dropdown-toggle',
                    href: '#',
                    role: 'button',
                    'data-bs-toggle': 'dropdown',
                    'aria-expanded': 'false'
                },
                label
            ),
            el('ul', { className: 'dropdown-menu' }, ...menuChildren)
        );
    }

    render() {
        const { id, label, href = '#', active = false, disabled = false, dropdownItems, onClick } = this.props;

        if (Array.isArray(dropdownItems) && dropdownItems.length > 0) {
            return this.renderDropdown(id, label, dropdownItems);
        }

        const linkClass = ['nav-link', active ? 'active' : '', disabled ? 'disabled' : '']
            .filter(Boolean)
            .join(' ');

        const linkProps = {
            className: linkClass,
            href: disabled ? undefined : href,
            onClick: disabled ? undefined : onClick
        };

        if (active) {
            linkProps['aria-current'] = 'page';
        }
        if (disabled) {
            linkProps['aria-disabled'] = 'true';
        }

        return el('li', { key: id, className: 'nav-item' }, el('a', linkProps, label));
    }
}

class NavMenu extends React.Component {
    render() {
        const { items = [], className = 'navbar-nav me-auto mb-2 mb-lg-0' } = this.props;
        return el(
            'ul',
            { className },
            ...items.map((item, index) =>
                el(NavItem, Object.assign({ key: item.id || index, id: item.id || index }, item))
            )
        );
    }
}

class SearchForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = { query: '' };
        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleChange(event) {
        this.setState({ query: event.target.value });
    }

    handleSubmit(event) {
        event.preventDefault();
        if (typeof this.props.onSearch === 'function') {
            this.props.onSearch(this.state.query);
        }
    }

    render() {
        const { placeholder = 'Search', buttonText = 'Search', ariaLabel = 'Search' } = this.props;
        return el(
            'form',
            { className: 'd-flex', role: 'search', onSubmit: this.handleSubmit },
            el('input', {
                className: 'form-control me-2',
                type: 'search',
                placeholder,
                'aria-label': ariaLabel,
                value: this.state.query,
                onChange: this.handleChange
            }),
            el('button', { className: 'btn btn-outline-success', type: 'submit' }, buttonText)
        );
    }
}

class Navbar extends React.Component {
    render() {
        const {
            collapseId = 'navbarSupportedContent',
            navClass = 'navbar navbar-expand-lg bg-body-tertiary',
            brand,
            navItems = [],
            search
        } = this.props;

        return el(
            'nav',
            { className: navClass },
            el(
                'div',
                { className: 'container-fluid' },
                brand ? el(NavbarBrand, brand) : null,
                el(NavbarToggler, { targetId: collapseId }),
                el(
                    'div',
                    { className: 'collapse navbar-collapse', id: collapseId },
                    el(NavMenu, { items: navItems }),
                    search ? el(SearchForm, search) : null
                )
            )
        );
    }
}

const navbarProps = {
    brand: {
        href: '/',
        text: 'Ковбаса INC',
        src: 'static/image/logo.png',
        alt: 'Ковбаса INC',
        width: '30',
        height: '24'
    },
    navItems: [
        { id: 'home', label: 'Home', href: '#', active: true },
        { id: 'link', label: 'Link', href: '#' },
        {
            id: 'dropdown',
            label: 'Dropdown',
            dropdownItems: [
                { label: 'Action', href: '#' },
                { label: 'Another action', href: '#' },
                { type: 'divider' },
                { label: 'Something else here', href: '#' }
            ]
        },
        { id: 'disabled', label: 'Disabled', disabled: true }
    ],
    search: {
        placeholder: 'Search',
        buttonText: 'Search',
        onSearch: (query) => console.log('Пошук:', query)
    }
};

ReactDOM.render(el(Navbar, navbarProps), rootContainer);