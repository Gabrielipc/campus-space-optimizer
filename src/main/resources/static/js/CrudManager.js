// static/js/CrudManager.js
import FormBuilder from './crud/FormBuilder.js';

class CrudManager {
    constructor(rootId) {
        this.root = document.getElementById(rootId);
        this.dto = this.root.dataset.entity;
        this.action = this.root.dataset.action;
        this.entitySlug = this.root.dataset.entitySlug;
        this.pageTitle = this.root.dataset.pageTitle || this.dto.replace('RequestDTO', '');
        this.contextPath = this.resolveContextPath();
        this.init();
    }

    resolveContextPath() {
        const scriptPath = new URL(import.meta.url).pathname;
        const marker = '/js/CrudManager.js';
        return scriptPath.endsWith(marker)
            ? scriptPath.slice(0, -marker.length)
            : '';
    }

    apiUrl(path) {
        if (!path) return this.contextPath;
        return `${this.contextPath}${path.startsWith('/') ? path : `/${path}`}`;
    }

    headers(json = false) {
        const headers = {};
        const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
        if (json) headers['Content-Type'] = 'application/json';
        if (token) headers.Authorization = `Bearer ${token}`;
        return headers;
    }

    async init() {
        const response = await fetch(this.apiUrl(`/metadata/${this.dto}`), {
            headers: this.headers()
        });
        if (!response.ok) {
            this.root.innerHTML = '<p class="text-red-600">No se pudo cargar la metadata.</p>';
            return;
        }

        this.meta = await response.json();
        this.renderLayout();

        if (this.action !== 'listar') {
            this.formBuilder = new FormBuilder('crudForm', this.meta.fields);
            await this.formBuilder.render();
            this.bindEvents();
        }

        await this.loadList();
    }

    renderLayout() {
        const showForm = this.action !== 'listar';
        const actionLabel = this.action === 'crear' ? 'Crear' : this.action === 'all' ? 'Gestionar' : 'Listar';
        this.root.innerHTML = `
            <section class="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                    <p class="text-sm text-muted-foreground text-gray-500">${actionLabel}</p>
                    <h2 class="text-xl font-semibold text-gray-900">${this.pageTitle}</h2>
                </div>
                ${this.entitySlug ? `
                <div class="inline-flex w-fit overflow-hidden rounded-sm border border-gray-200 bg-white text-sm shadow-sm">
                    <a class="px-3 py-2 ${this.action === 'crear' ? 'bg-[#1e3a5f] text-white' : 'text-gray-600 hover:bg-gray-50'}"
                       href="${this.apiUrl(`/crear/${this.entitySlug}`)}">Crear</a>
                    <a class="border-l border-gray-200 px-3 py-2 ${this.action === 'listar' ? 'bg-[#1e3a5f] text-white' : 'text-gray-600 hover:bg-gray-50'}"
                       href="${this.apiUrl(`/listar/${this.entitySlug}`)}">Listar</a>
                </div>` : ''}
            </section>
            ${showForm ? `
            <section class="app-card mb-8 p-5">
                <form id="crudForm" class="grid gap-4 md:grid-cols-2"></form>
                <button form="crudForm" type="submit"
                        class="mt-4 rounded-sm bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#172f4d]">
                    Guardar
                </button>
            </section>` : ''}
            <section class="app-card overflow-x-auto">
                <table class="min-w-full text-sm">
                    <thead id="crudTableHead" class="bg-[#eef2f6] text-left text-gray-700"></thead>
                    <tbody id="crudTableBody" class="divide-y divide-gray-100"></tbody>
                </table>
            </section>
        `;
    }

    bindEvents() {
        document.getElementById('crudForm')
            .addEventListener('submit', e => this.create(e));
    }

    async create(e) {
        e.preventDefault();
        const data = this.formBuilder.readValues();
        const response = await fetch(this.apiUrl(this.meta.baseUrl), {
            method: 'POST',
            headers: this.headers(true),
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            alert('No se pudo guardar el registro.');
            return;
        }

        await this.loadList();
        e.target.reset();
    }

    async loadList() {
        const response = await fetch(this.apiUrl(this.meta.baseUrl), {
            headers: this.headers()
        });
        if (!response.ok) {
            document.getElementById('crudTableBody').innerHTML =
                '<tr><td class="p-4 text-red-600">No se pudo cargar la lista.</td></tr>';
            return;
        }

        const items = await response.json();
        this.renderTable(items);
    }

    renderTable(items) {
        const fields = this.meta.fields;
        document.getElementById('crudTableHead').innerHTML = `
            <tr>${fields.map(f => `<th class="px-4 py-3 text-xs font-semibold uppercase text-gray-600">${f.label}</th>`).join('')}</tr>
        `;

        const body = document.getElementById('crudTableBody');
        if (!items.length) {
            body.innerHTML = `<tr><td class="p-4 text-gray-500" colspan="${fields.length}">Sin registros.</td></tr>`;
            return;
        }

        body.innerHTML = items.map(item => `
            <tr class="hover:bg-gray-50">${fields.map(f => `<td class="px-4 py-3 text-gray-800">${this.formatValue(item[f.name])}</td>`).join('')}</tr>
        `).join('');
    }

    formatValue(value) {
        if (value == null) return '';
        if (Array.isArray(value)) {
            return value.map(v => this.formatValue(v)).join(', ');
        }
        if (typeof value === 'object') {
            return value.nombre ?? value.codigo ?? value.descripcion ?? value.id ?? JSON.stringify(value);
        }
        return String(value);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CrudManager('crud-root');
});
