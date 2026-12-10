(function () {
'use strict';

/* ===== Начальные данные (попадают в localStorage при первом запуске) ===== */
let orders = [
  {
    id: '1',
    description: 'Поездка по адресу ул. Ленина, 5',
    createdAt: new Date('2026-11-21T14:48:00'),
    author: 'Иванов И.И.',
    clientId: 'c1',
    driverId: 'd1',
    pickupAddress: 'р-т Независимости, 120',
    deliveryAddress: 'ул. Ленина, 5',
    serviceType: 'business',
    status: 'in_progress',
    price: 25.50
  },
  {
    id: '2',
    description: 'Поездка по адресу ул. Немига, 12',
    createdAt: new Date('2026-11-21T14:52:00'),
    author: 'Сидорова А.В.',
    clientId: 'c2',
    driverId: 'd2',
    pickupAddress: 'ул. Притыцкого, 29',
    deliveryAddress: 'ул. Немига, 12',
    serviceType: 'economy',
    status: 'in_progress',
    price: 11.80
  },
  {
    id: '3',
    description: 'Поездка по адресу пр-т Победителей, 84',
    createdAt: new Date('2026-11-21T14:55:00'),
    author: 'Кузнецов М.А.',
    clientId: 'c3',
    driverId: 'd3',
    pickupAddress: 'ул. Кальварийская, 17',
    deliveryAddress: 'пр-т Победителей, 84',
    serviceType: 'business',
    status: 'in_progress',
    price: 19.60
  },
  {
    id: '4',
    description: 'Поездка по адресу ул. Сурганова, 48',
    createdAt: new Date('2026-11-21T14:58:00'),
    author: 'Попова Е.С.',
    clientId: 'c4',
    driverId: null,
    pickupAddress: 'ул. Якуба Коласа, 73',
    deliveryAddress: 'ул. Сурганова, 48',
    serviceType: 'economy',
    status: 'new',
    price: 7.40
  },
  {
    id: '5',
    description: 'Поездка по адресу ул. Мстиславца, 11',
    createdAt: new Date('2026-11-21T15:00:00'),
    author: 'Смирнов О.П.',
    clientId: 'c5',
    driverId: null,
    pickupAddress: 'пр-т Независимости, 95',
    deliveryAddress: 'ул. Мстиславца, 11',
    serviceType: 'economy',
    status: 'new',
    price: 8.90
  },
  {
    id: '6',
    description: 'Поездка по адресу ул. Тимирязева, 65',
    createdAt: new Date('2026-11-21T15:01:00'),
    author: 'Волкова Н.Д.',
    clientId: 'c6',
    driverId: null,
    pickupAddress: 'ул. Богдановича, 40',
    deliveryAddress: 'ул. Тимирязева, 65',
    serviceType: 'business',
    status: 'new',
    price: 16.30
  },
  {
    id: '7',
    description: 'Поездка по адресу ул. Кедышко, 12',
    createdAt: new Date('2026-11-21T15:02:00'),
    author: 'Лебедев К.Н.',
    clientId: 'c7',
    driverId: null,
    pickupAddress: 'ул. Кнорина, 30',
    deliveryAddress: 'ул. Кедышко, 12',
    serviceType: 'economy',
    status: 'new',
    price: 6.70
  },
  {
    id: '8',
    description: 'Поездка по адресу ул. Одоевского, 105',
    createdAt: new Date('2026-11-21T15:03:00'),
    author: 'Соколова И.Р.',
    clientId: 'c8',
    driverId: null,
    pickupAddress: 'ул. Неманская, 8',
    deliveryAddress: 'ул. Одоевского, 105',
    serviceType: 'economy',
    status: 'new',
    price: 13.20
  },
  {
    id: '9',
    description: 'Поездка по адресу ул. Аэродромная, 18',
    createdAt: new Date('2026-11-21T13:30:00'),
    author: 'Никитин А.С.',
    clientId: 'c9',
    driverId: 'd4',
    pickupAddress: 'ул. Бобруйская, 6',
    deliveryAddress: 'ул. Аэродромная, 18',
    serviceType: 'economy',
    status: 'completed',
    price: 9.50
  },
  {
    id: '10',
    description: 'Поездка по адресу пр-т Дзержинского, 119',
    createdAt: new Date('2026-11-21T13:45:00'),
    author: 'Егорова Т.В.',
    clientId: 'c10',
    driverId: 'd5',
    pickupAddress: 'ул. Есенина, 30',
    deliveryAddress: 'пр-т Дзержинского, 119',
    serviceType: 'economy',
    status: 'completed',
    price: 10.80
  },
  {
    id: '11',
    description: 'Поездка по адресу ул. Ульяновская, 25',
    createdAt: new Date('2026-11-21T14:00:00'),
    author: 'Павлов В.М.',
    clientId: 'c11',
    driverId: 'd6',
    pickupAddress: 'ул. Ленина, 12',
    deliveryAddress: 'ул. Ульяновская, 25',
    serviceType: 'economy',
    status: 'completed',
    price: 7.90
  },
  {
    id: '12',
    description: 'Поездка по адресу пр-т Пушкина, 39',
    createdAt: new Date('2026-11-21T14:10:00'),
    author: 'Филиппова Д.К.',
    clientId: 'c12',
    driverId: 'd7',
    pickupAddress: 'ул. Максима Богдановича, 21',
    deliveryAddress: 'пр-т Пушкина, 39',
    serviceType: 'business',
    status: 'completed',
    price: 21.40
  },
  {
    id: '13',
    description: 'Поездка по адресу ул. Бурдейного, 6',
    createdAt: new Date('2026-11-21T14:15:00'),
    author: 'Тарасов Р.И.',
    clientId: 'c13',
    driverId: 'd8',
    pickupAddress: 'ул. Голубева, 9',
    deliveryAddress: 'ул. Бурдейного, 6',
    serviceType: 'economy',
    status: 'completed',
    price: 8.30
  },
  {
    id: '14',
    description: 'Поездка по адресу ул. Калиновского, 55',
    createdAt: new Date('2026-11-21T14:20:00'),
    author: 'Зайцева О.Л.',
    clientId: 'c14',
    driverId: 'd9',
    pickupAddress: 'ул. Лукьяновича, 12',
    deliveryAddress: 'ул. Калиновского, 55',
    serviceType: 'economy',
    status: 'completed',
    price: 14.10
  },
  {
    id: '15',
    description: 'Поездка по адресу ул. Ротмистрова, 70',
    createdAt: new Date('2026-11-21T14:25:00'),
    author: 'Данилов С.Е.',
    clientId: 'c15',
    driverId: 'd10',
    pickupAddress: 'ул. Никифорова, 19',
    deliveryAddress: 'ул. Ротмистрова, 70',
    serviceType: 'economy',
    status: 'completed',
    price: 6.20
  },
  {
    id: '16',
    description: 'Поездка по адресу ул. Плеханова, 44',
    createdAt: new Date('2026-11-21T12:40:00'),
    author: 'Комарова Е.А.',
    clientId: 'c16',
    driverId: null,
    pickupAddress: 'ул. Будённого, 15',
    deliveryAddress: 'ул. Плеханова, 44',
    serviceType: 'economy',
    status: 'cancelled',
    price: 5.80
  },
  {
    id: '17',
    description: 'Поездка по адресу ул. Притыцкого, 156',
    createdAt: new Date('2026-11-21T13:10:00'),
    author: 'Мельник Н.П.',
    clientId: 'c17',
    driverId: null,
    pickupAddress: 'пр-т Победителей, 120',
    deliveryAddress: 'ул. Притыцкого, 156',
    serviceType: 'business',
    status: 'cancelled',
    price: 24.70
  },
  {
    id: '18',
    description: 'Поездка по адресу ул. Коржа, 8',
    createdAt: new Date('2026-11-21T14:05:00'),
    author: 'Ковалёв Д.С.',
    clientId: 'c18',
    driverId: null,
    pickupAddress: 'ул. Домбровская, 3',
    deliveryAddress: 'ул. Коржа, 8',
    serviceType: 'economy',
    status: 'cancelled',
    price: 4.90
  },
  {
    id: '19',
    description: 'Поездка по адресу пр-т Машерова, 17',
    createdAt: new Date('2026-11-21T14:35:00'),
    author: 'Григорьева А.М.',
    clientId: 'c19',
    driverId: null,
    pickupAddress: 'ул. Красная, 7',
    deliveryAddress: 'пр-т Машерова, 17',
    serviceType: 'economy',
    status: 'cancelled',
    price: 6.10
  },
  {
    id: '20',
    description: 'Поездка по адресу ул. Жилуновича, 15',
    createdAt: new Date('2026-11-21T14:42:00'),
    author: 'Алексеев В.Г.',
    clientId: 'c20',
    driverId: null,
    pickupAddress: 'ул. Ванеева, 22',
    deliveryAddress: 'ул. Жилуновича, 15',
    serviceType: 'economy',
    status: 'cancelled',
    price: 7.60
  }
];

let clients = [
  { id: 'c1', name: 'Иванов И.И.', phone: '+375291110101', password: '1234', createdAt: new Date('2026-11-01T10:00:00') },
  { id: 'c2', name: 'Сидорова А.В.', phone: '+375291110102', password: '1234', createdAt: new Date('2026-11-02T10:15:00') },
  { id: 'c3', name: 'Кузнецов М.А.', phone: '+375291110103', password: '1234', createdAt: new Date('2026-11-03T10:30:00') },
  { id: 'c4', name: 'Попова Е.С.', phone: '+375291110104', password: '1234', createdAt: new Date('2026-11-04T10:45:00') },
  { id: 'c5', name: 'Смирнов О.П.', phone: '+375291110105', password: '1234', createdAt: new Date('2026-11-05T11:00:00') },
  { id: 'c6', name: 'Волкова Н.Д.', phone: '+375291110106', password: '1234', createdAt: new Date('2026-11-06T11:15:00') },
  { id: 'c7', name: 'Лебедев К.Н.', phone: '+375291110107', password: '1234', createdAt: new Date('2026-11-07T11:30:00') },
  { id: 'c8', name: 'Соколова И.Р.', phone: '+375291110108', password: '1234', createdAt: new Date('2026-11-08T11:45:00') },
  { id: 'c9', name: 'Никитин А.С.', phone: '+375291110109', password: '1234', createdAt: new Date('2026-11-09T12:00:00') },
  { id: 'c10', name: 'Егорова Т.В.', phone: '+375291110110', password: '1234', createdAt: new Date('2026-11-10T12:15:00') },
  { id: 'c11', name: 'Павлов В.М.', phone: '+375291110111', password: '1234', createdAt: new Date('2026-11-11T12:30:00') },
  { id: 'c12', name: 'Филиппова Д.К.', phone: '+375291110112', password: '1234', createdAt: new Date('2026-11-12T12:45:00') },
  { id: 'c13', name: 'Тарасов Р.И.', phone: '+375291110113', password: '1234', createdAt: new Date('2026-11-13T13:00:00') },
  { id: 'c14', name: 'Зайцева О.Л.', phone: '+375291110114', password: '1234', createdAt: new Date('2026-11-14T13:15:00') },
  { id: 'c15', name: 'Данилов С.Е.', phone: '+375291110115', password: '1234', createdAt: new Date('2026-11-15T13:30:00') },
  { id: 'c16', name: 'Комарова Е.А.', phone: '+375291110116', password: '1234', createdAt: new Date('2026-11-16T13:45:00') },
  { id: 'c17', name: 'Мельник Н.П.', phone: '+375291110117', password: '1234', createdAt: new Date('2026-11-17T14:00:00') },
  { id: 'c18', name: 'Ковалёв Д.С.', phone: '+375291110118', password: '1234', createdAt: new Date('2026-11-18T14:15:00') },
  { id: 'c19', name: 'Григорьева А.М.', phone: '+375291110119', password: '1234', createdAt: new Date('2026-11-19T14:30:00') },
  { id: 'c20', name: 'Алексеев В.Г.', phone: '+375291110120', password: '1234', createdAt: new Date('2026-11-20T14:45:00') }
];
let drivers = [
  { id: 'd1', name: 'Петров П.П.', phone: '+375297650101', carModel: 'Mercedes E200', rating: 4.9, mileage: 450, carStatus: 'busy', password: '1234', createdAt: new Date('2026-10-01T09:00:00') },
  { id: 'd2', name: 'Козлов Д.С.', phone: '+375297650102', carModel: 'VW Polo', rating: 4.7, mileage: 380, carStatus: 'busy', password: '1234', createdAt: new Date('2026-10-02T09:00:00') },
  { id: 'd3', name: 'Морозов В.И.', phone: '+375297650103', carModel: 'BMW 520i', rating: 4.8, mileage: 410, carStatus: 'busy', password: '1234', createdAt: new Date('2026-10-03T09:00:00') },
  { id: 'd4', name: 'Фёдоров С.А.', phone: '+375297650104', carModel: 'Kia Rio', rating: 4.6, mileage: 310, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-04T09:00:00') },
  { id: 'd5', name: 'Гусев А.А.', phone: '+375297650105', carModel: 'Hyundai Solaris', rating: 4.5, mileage: 290, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-05T09:00:00') },
  { id: 'd6', name: 'Орлов Н.В.', phone: '+375297650106', carModel: 'Renault Logan', rating: 4.4, mileage: 275, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-06T09:00:00') },
  { id: 'd7', name: 'Захаров П.П.', phone: '+375297650107', carModel: 'Audi A6', rating: 4.9, mileage: 520, carStatus: 'booked', password: '1234', createdAt: new Date('2026-10-07T09:00:00') },
  { id: 'd8', name: 'Максимов Д.О.', phone: '+375297650108', carModel: 'Skoda Rapid', rating: 4.3, mileage: 240, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-08T09:00:00') },
  { id: 'd9', name: 'Борисов И.С.', phone: '+375297650109', carModel: 'VW Jetta', rating: 4.7, mileage: 360, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-09T09:00:00') },
  { id: 'd10', name: 'Крылов А.Д.', phone: '+375297650110', carModel: 'Kia Cerato', rating: 4.2, mileage: 195, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-10T09:00:00') },
  { id: 'd11', name: 'Сидоров С.С.', phone: '+375297650111', carModel: 'Lada Vesta', rating: 3.2, mileage: 120, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-11T09:00:00') },
  { id: 'd12', name: 'Романов Е.В.', phone: '+375297650112', carModel: 'Toyota Camry', rating: 4.8, mileage: 430, carStatus: 'booked', password: '1234', createdAt: new Date('2026-10-12T09:00:00') },
  { id: 'd13', name: 'Тихонов М.П.', phone: '+375297650113', carModel: 'Hyundai Accent', rating: 4.5, mileage: 285, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-13T09:00:00') },
  { id: 'd14', name: 'Белов К.А.', phone: '+375297650114', carModel: 'Skoda Octavia', rating: 4.6, mileage: 340, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-14T09:00:00') },
  { id: 'd15', name: 'Громов В.С.', phone: '+375297650115', carModel: 'Nissan Almera', rating: 4.1, mileage: 180, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-15T09:00:00') },
  { id: 'd16', name: 'Савин И.Н.', phone: '+375297650116', carModel: 'Ford Focus', rating: 4.4, mileage: 260, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-16T09:00:00') },
  { id: 'd17', name: 'Медведев О.Р.', phone: '+375297650117', carModel: 'Geely Emgrand', rating: 4.7, mileage: 390, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-17T09:00:00') },
  { id: 'd18', name: 'Ершов Т.Д.', phone: '+375297650118', carModel: 'Geely Tugella', rating: 4.9, mileage: 480, carStatus: 'booked', password: '1234', createdAt: new Date('2026-10-18T09:00:00') },
  { id: 'd19', name: 'Фомин А.Л.', phone: '+375297650119', carModel: 'VW Passat', rating: 4.6, mileage: 330, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-19T09:00:00') },
  { id: 'd20', name: 'Давыдов С.М.', phone: '+375297650120', carModel: 'Kia K5', rating: 4.8, mileage: 415, carStatus: 'free', password: '1234', createdAt: new Date('2026-10-20T09:00:00') }
];

/* =====================================================================
   Утилиты и localStorage
   ===================================================================== */
const STORAGE_KEYS = Object.freeze({
  clients: 'taxi.clients',
  drivers: 'taxi.drivers',
  orders: 'taxi.orders',
  complaints: 'taxi.complaints',
  session: 'taxi.session'
});

const storage = {
  read(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? null : JSON.parse(raw);
    } catch (e) {
      return null;
    }
  },
  write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn(`localStorage недоступен (${key}):`, e);
      return false;
    }
  },
  remove(key) {
    try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }
};

const PHONE_RE = /^\+?\d{7,15}$/;
const normalizePhone = s => String(s ?? '').replace(/[\s()-]/g, '');
const phoneDigits = s => normalizePhone(s).replace(/\D/g, '');
const isValidPhone = s => PHONE_RE.test(normalizePhone(s));

/** JSON хранит даты строками — возвращаем createdAt в Date. */
function reviveDates(item) {
  if (item && typeof item === 'object' && typeof item.createdAt === 'string') {
    return { ...item, createdAt: new Date(item.createdAt) };
  }
  return item;
}

function compareValues(a, b, field) {
  if (field === 'id') {
    const na = parseInt(String(a).replace(/\D/g, ''), 10);
    const nb = parseInt(String(b).replace(/\D/g, ''), 10);
    if (!isNaN(na) && !isNaN(nb) && na !== nb) return na - nb;
    return String(a).localeCompare(String(b));
  }
  if (typeof a === 'string' && typeof b === 'string') return a.localeCompare(b, 'ru');
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

/* =====================================================================
   Модель
   ===================================================================== */
class BaseCollection {
  #items;
  #storageKey;

  constructor(items = [], storageKey = null) {
    this.#items = Array.isArray(items) ? [...items] : [];
    this.#storageKey = storageKey;
  }

  _getRawItems() {
    return this.#items;
  }

  _findIndexById(id) {
    return this.#items.findIndex(item => item.id === id);
  }

  /** Текст, по которому работает фильтр `search` (переопределяется в потомках). */
  _searchText() {
    return '';
  }

  _matchesFilter(item, key, value) {
    if (key === 'search') {
      const needle = String(value).trim().toLowerCase();
      const hay = this._searchText(item).toLowerCase();
      const squash = s => s.replace(/[\s()-]/g, '');
      return hay.includes(needle) || squash(hay).includes(squash(needle));
    }
    if (key === 'createdAt' && value instanceof Date) {
      return item.createdAt.getTime() === value.getTime();
    }
    if (key === 'name' && typeof item.name === 'string' && typeof value === 'string') {
      return item.name.toLowerCase().includes(value.toLowerCase());
    }
    return item[key] === value;
  }

  validateObj(obj) {
    return Boolean(obj && typeof obj === 'object' && typeof obj.id === 'string' && obj.id.trim() !== '');
  }

  /* ---------- localStorage ---------- */

  /** Сохраняет текущее состояние коллекции в localStorage. */
  save() {
    if (!this.#storageKey) return false;
    return storage.write(this.#storageKey, this.#items);
  }

  /**
   * Восстанавливает коллекцию из localStorage (вызывается один раз на старте).
   * Если хранилище пусто — записывает в него начальный набор и возвращает false.
   */
  restore() {
    if (!this.#storageKey) return false;
    const stored = storage.read(this.#storageKey);
    if (!Array.isArray(stored)) {
      this.save();
      return false;
    }
    this.#items = stored.map(reviveDates).filter(item => this.validateObj(item));
    return true;
  }

  /* ---------- CRUD ---------- */

  getObjs(skip = 0, top = 10, filterConfig = {}, sortConfig = { field: 'createdAt', order: 'asc' }) {
    if (typeof skip !== 'number' || skip < 0 || typeof top !== 'number' || top < 0) return [];

    const filters = filterConfig && typeof filterConfig === 'object' ? Object.entries(filterConfig) : [];
    const result = this.#items.filter(item =>
      filters.every(([key, value]) =>
        value === undefined || value === null || value === '' || this._matchesFilter(item, key, value)
      )
    );

    const field = sortConfig?.field || 'createdAt';
    const dir = sortConfig?.order === 'desc' ? -1 : 1;
    result.sort((a, b) => compareValues(a[field], b[field], field) * dir);

    return result.slice(skip, skip + top).map(item => ({ ...item }));
  }

  getObj(id) {
    if (typeof id !== 'string' || id.trim() === '') return null;
    const item = this.#items.find(i => i.id === id);
    return item ? { ...item } : null;
  }

  #push(obj) {
    if (!this.validateObj(obj)) return false;
    if (this._findIndexById(obj.id) !== -1) return false;
    this.#items.push({ ...obj });
    return true;
  }

  addObj(obj) {
    if (!this.#push(obj)) return false;
    this.save();
    return true;
  }

  editObj(id, updates) {
    if (typeof id !== 'string' || !updates || typeof updates !== 'object') return false;
    const index = this._findIndexById(id);
    if (index === -1) return false;
    if ('id' in updates || 'createdAt' in updates) return false;

    const updated = { ...this.#items[index], ...updates };
    if (!this.validateObj(updated)) return false;

    this.#items[index] = updated;
    this.save();
    return true;
  }

  removeObj(id) {
    if (typeof id !== 'string' || id.trim() === '') return false;
    const index = this._findIndexById(id);
    if (index === -1) return false;
    this.#items.splice(index, 1);
    this.save();
    return true;
  }

  /** Возвращает элементы, которые не удалось добавить. */
  addAll(list) {
    if (!Array.isArray(list)) return [];
    const failed = list.filter(item => !this.#push(item));
    this.save();
    return failed;
  }

  clear() {
    this.#items = [];
    this.save();
  }

  get size() {
    return this.#items.length;
  }
}

class ClientCollection extends BaseCollection {
  _searchText(item) {
    return `${item.name} ${item.phone}`;
  }

  validateObj(obj) {
    return (
      super.validateObj(obj) &&
      typeof obj.name === 'string' && obj.name.trim().length > 0 &&
      typeof obj.phone === 'string' && isValidPhone(obj.phone) &&
      typeof obj.password === 'string' && obj.password.length >= 4 &&
      obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime())
    );
  }
}

class DriverCollection extends BaseCollection {
  _searchText(item) {
    return `${item.name} ${item.phone} ${item.carModel}`;
  }

  validateObj(obj) {
    const validCarStatuses = ['free', 'busy', 'booked'];
    return (
      super.validateObj(obj) &&
      typeof obj.name === 'string' && obj.name.trim().length > 0 &&
      typeof obj.phone === 'string' && isValidPhone(obj.phone) &&
      typeof obj.password === 'string' && obj.password.length >= 4 &&
      typeof obj.carModel === 'string' && obj.carModel.trim().length > 0 &&
      typeof obj.rating === 'number' && obj.rating >= 0 && obj.rating <= 5 &&
      typeof obj.mileage === 'number' && obj.mileage >= 0 &&
      validCarStatuses.includes(obj.carStatus) &&
      obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime())
    );
  }
}

class OrderCollection extends BaseCollection {
  #clientsRef;
  #driversRef;

  constructor(orders = [], clientsCollection, driversCollection, storageKey = null) {
    super(orders, storageKey);
    this.#clientsRef = clientsCollection;
    this.#driversRef = driversCollection;
  }

  _searchText(item) {
    return `${item.pickupAddress} ${item.deliveryAddress}`;
  }

  validateObj(obj) {
    if (!obj || typeof obj !== 'object') return false;

    const validServiceTypes = ['economy', 'business'];
    const validStatuses = ['new', 'accepted', 'in_progress', 'completed', 'cancelled'];
    const needDriver = ['accepted', 'in_progress', 'completed'];

    const clientExists = this.#clientsRef ? Boolean(this.#clientsRef.getObj(obj.clientId)) : true;
    const hasDriver = obj.driverId !== null && obj.driverId !== undefined;
    const driverValid = !hasDriver ||
      (typeof obj.driverId === 'string' && (this.#driversRef ? Boolean(this.#driversRef.getObj(obj.driverId)) : true));
    const driverRequired = !needDriver.includes(obj.status) || hasDriver;
    const optionsValid = obj.options === undefined || (obj.options !== null && typeof obj.options === 'object');
    const prefValid = obj.preferredCar === undefined || typeof obj.preferredCar === 'string';

    return (
      super.validateObj(obj) &&
      typeof obj.description === 'string' && obj.description.length > 0 && obj.description.length < 200 &&
      obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime()) &&
      typeof obj.author === 'string' && obj.author.trim().length > 0 &&
      typeof obj.clientId === 'string' && clientExists &&
      driverValid && driverRequired &&
      typeof obj.pickupAddress === 'string' && obj.pickupAddress.trim() !== '' &&
      typeof obj.deliveryAddress === 'string' && obj.deliveryAddress.trim() !== '' &&
      validServiceTypes.includes(obj.serviceType) &&
      validStatuses.includes(obj.status) &&
      typeof obj.price === 'number' && obj.price >= 0 &&
      optionsValid && prefValid
    );
  }

  editObj(id, updates) {
    if (updates && ('author' in updates || 'clientId' in updates)) return false;
    return super.editObj(id, updates);
  }
}

class ComplaintCollection extends BaseCollection {
  _searchText(item) {
    return `${item.authorName} ${item.text}`;
  }

  validateObj(obj) {
    return (
      super.validateObj(obj) &&
      typeof obj.orderId === 'string' && obj.orderId.trim() !== '' &&
      typeof obj.authorId === 'string' && obj.authorId.trim() !== '' &&
      typeof obj.authorName === 'string' && obj.authorName.trim() !== '' &&
      ['client', 'driver'].includes(obj.authorRole) &&
      typeof obj.text === 'string' && obj.text.trim().length > 0 && obj.text.length <= 1000 &&
      obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime())
    );
  }
}

const clientCollection = new ClientCollection(clients, STORAGE_KEYS.clients);
const driverCollection = new DriverCollection(drivers, STORAGE_KEYS.drivers);
const orderCollection = new OrderCollection(orders, clientCollection, driverCollection, STORAGE_KEYS.orders);
const complaintCollection = new ComplaintCollection([], STORAGE_KEYS.complaints);

/* Администратор не хранится в коллекциях клиентов/водителей. */
const ADMIN_ACCOUNT = Object.freeze({
  id: 'admin1',
  name: 'Администратор',
  role: 'admin',
  phone: '+375299191065',
  password: 'admin'
});

/* Права доступа к заказу — общие для представления и контроллера. */
function canModifyOrder(order, user) {
  if (!user || !order) return false;
  if (order.status !== 'new' && order.status !== 'accepted') return false;
  return user.role === 'admin' || (user.role === 'client' && order.clientId === user.id);
}

const OPTION_LABELS = Object.freeze({
  childSeat: 'детское кресло',
  music: 'музыка',
  movies: 'фильмы',
  drinks: 'напитки',
  snacks: 'закуски'
});

function describeOptions(order) {
  const parts = Object.entries(OPTION_LABELS)
    .filter(([key]) => order.options && order.options[key])
    .map(([, label]) => label);
  if (order.preferredCar) parts.push(`марка авто: ${order.preferredCar}`);
  return parts.length ? parts.join(', ') : 'нет';
}

function calcPrice(serviceType, options = {}) {
  let price = serviceType === 'business' ? 14 : 6;
  if (options.childSeat) price += 1.5;
  ['music', 'movies', 'drinks', 'snacks'].forEach(k => { if (options[k]) price += 1; });
  return Math.round(price * 100) / 100;
}

/* =====================================================================
   Представление (View)
   Весь пользовательский текст вставляется через textContent — без innerHTML.
   ===================================================================== */
let currentUser = null;

function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(key, value === true ? '' : value);
  });
  children.flat().forEach(child => node.append(child));
  return node;
}

class OrderView {
  #tbody;
  #usersTbody;
  #statusLabels = {
    'new': 'Новый',
    'accepted': 'Принят',
    'in_progress': 'В пути',
    'completed': 'Завершён',
    'cancelled': 'Отменён'
  };

  constructor(tbodyId, usersTbodyId = 'admin-users-tbody') {
    this.#tbody = document.getElementById(tbodyId);
    this.#usersTbody = document.getElementById(usersTbodyId);
  }

  statusLabel(status) {
    return this.#statusLabels[status] || status;
  }

  #emptyRow(colspan, text) {
    return h('tr', {}, h('td', { colspan, style: 'text-align:center;', text }));
  }

  #createOrderRow(order) {
    const tr = h('tr', { dataset: { orderId: order.id } });

    [
      order.id,
      order.pickupAddress || '—',
      order.deliveryAddress || '—',
      order.serviceType === 'business' ? 'Бизнес' : 'Эконом',
      this.statusLabel(order.status)
    ].forEach(text => tr.append(h('td', { text })));

    const actions = h('td', {},
      h('a', { class: 'btn btn--small', href: '#screen-order-view', dataset: { id: order.id }, text: 'Просмотр' })
    );
    if (canModifyOrder(order, currentUser)) {
      actions.append(
        ' ',
        h('a', { class: 'btn btn--small btn--ghost', href: '#screen-order-edit', dataset: { id: order.id }, text: 'Ред.' }),
        ' ',
        h('button', { type: 'button', class: 'btn btn--small btn--danger', dataset: { deleteId: order.id }, text: 'Удалить' })
      );
    }
    tr.append(actions);
    return tr;
  }

  /* ---------- Заказы ---------- */

  renderOrders(ordersList) {
    if (!this.#tbody) return;
    this.#tbody.replaceChildren();

    if (!ordersList || ordersList.length === 0) {
      this.#tbody.append(this.#emptyRow(6, 'Заказы не найдены'));
      return;
    }
    ordersList.forEach(order => this.#tbody.append(this.#createOrderRow(order)));
  }

  orderRowCount() {
    return this.#tbody ? this.#tbody.querySelectorAll('tr[data-order-id]').length : 0;
  }

  hasOrderRow(id) {
    return Boolean(this.#tbody && this.#tbody.querySelector(`tr[data-order-id="${CSS.escape(id)}"]`));
  }

  addOrderToDOM(order, allSortedOrders) {
    if (!this.#tbody) return;

    const emptyRow = this.#tbody.querySelector('td[colspan="6"]');
    if (emptyRow) emptyRow.parentElement.remove();

    const newRow = this.#createOrderRow(order);
    const index = allSortedOrders.findIndex(o => o.id === order.id);

    if (index === -1 || index >= this.#tbody.children.length) {
      this.#tbody.append(newRow);
    } else {
      this.#tbody.insertBefore(newRow, this.#tbody.children[index]);
    }
  }

  removeOrderFromDOM(id) {
    if (!this.#tbody) return;
    const row = this.#tbody.querySelector(`tr[data-order-id="${CSS.escape(id)}"]`);
    if (row) row.remove();

    if (this.#tbody.children.length === 0) {
      this.#tbody.append(this.#emptyRow(6, 'Заказы не найдены'));
    }
  }

  editOrderInDOM(updatedOrder) {
    if (!this.#tbody) return;
    const oldRow = this.#tbody.querySelector(`tr[data-order-id="${CSS.escape(updatedOrder.id)}"]`);
    if (oldRow) oldRow.replaceWith(this.#createOrderRow(updatedOrder));
  }

  renderOrderDetails({ order, client, driver }) {
    const set = (id, text) => { document.getElementById(id).textContent = text; };
    set('view-id', order.id);
    set('view-client', client ? `${client.name}, ${client.phone}` : order.author);
    set('view-pickup', order.pickupAddress);
    set('view-delivery', order.deliveryAddress);
    set('view-class', order.serviceType === 'business' ? 'Бизнес' : 'Эконом');
    set('view-options', describeOptions(order));
    set('view-status', this.statusLabel(order.status));
    set('view-driver', driver
      ? `${driver.name}, ${driver.carModel}, ★${driver.rating}, ${driver.phone}`
      : 'Не назначен');
    set('view-price', `${order.price.toFixed(2)} BYN`);
    set('view-date', order.createdAt.toLocaleString('ru-RU'));
  }

  renderDriverOrders(newOrders, activeOrders, user) {
    const newList = document.getElementById('driver-new-list');
    const activeList = document.getElementById('driver-active-list');
    if (!newList || !activeList) return;

    const isDriver = user && user.role === 'driver';
    const button = (action, orderId, text, cls = '') =>
      h('button', { type: 'button', class: `btn btn--small ${cls}`.trim(), dataset: { action, orderId }, text });

    const card = (order, buttons) => h('li', { class: 'card' },
      h('h3', { text: `Заказ №${order.id} — ${order.serviceType === 'business' ? 'бизнес' : 'эконом'}` }),
      h('p', { text: `${order.pickupAddress} → ${order.deliveryAddress}` }),
      h('p', { text: `Клиент: ${order.author}. Опции: ${describeOptions(order)}` }),
      h('p', { text: `Статус: ${this.statusLabel(order.status)}. Стоимость: ${order.price.toFixed(2)} BYN` }),
      buttons.length ? h('p', {}, ...buttons.flatMap(b => [b, ' '])) : ''
    );

    newList.replaceChildren();
    if (newOrders.length === 0) newList.append(h('li', { class: 'note', text: 'Новых заказов нет.' }));
    newOrders.forEach(o => newList.append(card(o, isDriver ? [button('accept', o.id, 'Принять', 'btn--primary')] : [])));

    activeList.replaceChildren();
    if (!isDriver) {
      activeList.append(h('li', { class: 'note', text: 'Список текущих заказов доступен только водителю.' }));
      return;
    }
    if (activeOrders.length === 0) activeList.append(h('li', { class: 'note', text: 'Текущих заказов нет.' }));
    activeOrders.forEach(o => {
      const buttons = [];
      if (o.status === 'accepted') buttons.push(button('start', o.id, 'Начать поездку', 'btn--primary'));
      if (o.status === 'in_progress') buttons.push(button('complete', o.id, 'Завершить', 'btn--primary'));
      buttons.push(button('cancel', o.id, 'Отказаться', 'btn--danger'));
      activeList.append(card(o, buttons));
    });
  }

  /* ---------- Администратор ---------- */

  renderAdminUsers(users) {
    const tbody = this.#usersTbody;
    if (!tbody) return;
    tbody.replaceChildren();

    if (users.length === 0) {
      tbody.append(this.#emptyRow(5, 'Пользователи не найдены'));
      return;
    }

    users.forEach(u => {
      const roleText = u.kind === 'driver' ? `Водитель (${u.carModel}, ★${u.rating})` : 'Клиент';
      tbody.append(h('tr', { dataset: { userId: u.id } },
        h('td', { text: u.id }),
        h('td', { text: u.name }),
        h('td', { text: roleText }),
        h('td', { text: u.phone }),
        h('td', {},
          h('button', { type: 'button', class: 'btn btn--small btn--ghost', dataset: { editUser: u.id }, text: 'Редактировать' }),
          ' ',
          h('button', { type: 'button', class: 'btn btn--small btn--danger', dataset: { deleteUser: u.id }, text: 'Удалить' })
        )
      ));
    });
  }

  renderAdminStats(driversList) {
    const statsList = document.querySelector('#screen-admin .stats-list');
    if (!statsList) return;
    statsList.replaceChildren();

    if (!driversList.length) {
      statsList.append(h('li', { text: 'За выбранный период данных о водителях нет.' }));
      return;
    }

    const totalMileage = driversList.reduce((sum, d) => sum + d.mileage, 0);
    const avgMileage = Math.round(totalMileage / driversList.length);
    const sorted = [...driversList].sort((a, b) => b.rating - a.rating);
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const free = driversList.filter(d => d.carStatus === 'free').length;
    const booked = driversList.filter(d => d.carStatus !== 'free').length;

    const line = (label, value) => h('li', {}, `${label}: `, h('strong', { text: value }));
    statsList.append(
      line('Суммарный пробег всех водителей за период', `${totalMileage} км`),
      line('Средний пробег на водителя', `${avgMileage} км`),
      line('Водитель с максимальным рейтингом', `${best.name} (${best.rating})`),
      line('Водитель с минимальным рейтингом', `${worst.name} (${worst.rating})`),
      line('Свободных автомобилей', String(free)),
      line('Занятых/забронированных автомобилей', String(booked))
    );
  }

  renderComplaints(list) {
    const tbody = document.getElementById('complaints-tbody');
    if (!tbody) return;
    tbody.replaceChildren();
    if (list.length === 0) {
      tbody.append(this.#emptyRow(5, 'Жалоб нет'));
      return;
    }
    list.forEach(c => tbody.append(h('tr', {},
      h('td', { text: c.id }),
      h('td', { text: c.orderId }),
      h('td', { text: `${c.authorName} (${c.authorRole === 'driver' ? 'водитель' : 'клиент'})` }),
      h('td', { text: c.createdAt.toLocaleString('ru-RU') }),
      h('td', { text: c.text })
    )));
  }

  /* ---------- Общее ---------- */

  renderUserInterface(user) {
    const show = (id, visible) => {
      const el = document.getElementById(id);
      if (el) el.style.display = visible ? '' : 'none';
    };
    const role = user ? user.role : null;
    const roleNames = { client: 'клиент', driver: 'водитель', admin: 'админ' };

    const userInfoEl = document.getElementById('user-info');
    const authBtn = document.getElementById('nav-auth-btn');

    if (user) {
      if (userInfoEl) userInfoEl.textContent = `Пользователь: ${user.name} (${roleNames[role]})`;
      if (authBtn) { authBtn.textContent = 'Выйти'; authBtn.setAttribute('href', '#screen-home'); }
    } else {
      if (userInfoEl) userInfoEl.textContent = 'Гость';
      if (authBtn) { authBtn.textContent = 'Войти'; authBtn.setAttribute('href', '#screen-login'); }
    }

    show('nav-orders', Boolean(user));
    show('nav-order', role === 'client' || role === 'admin');
    show('hero-order-btn', role === 'client' || role === 'admin');
    show('nav-driver', role === 'driver' || role === 'admin');
    show('nav-admin', role === 'admin');
  }

  populateFilterOptions(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;

    select.replaceChildren(h('option', { value: '', text: 'Все статусы' }));
    Object.entries(this.#statusLabels).forEach(([value, label]) => {
      select.append(h('option', { value, text: label }));
    });
  }

  /** Кнопка «Показать ещё» и счётчик: prefix = 'orders' | 'users'. */
  setLoadMore(prefix, shown, total) {
    const btn = document.getElementById(`${prefix}-load-more`);
    const counter = document.getElementById(`${prefix}-counter`);
    if (btn) btn.hidden = shown >= total;
    if (counter) counter.textContent = total === 0 ? '' : `Показано ${Math.min(shown, total)} из ${total}`;
  }

  showMessage(el, text, kind = 'error') {
    if (!el) return;
    el.textContent = text || '';
    el.className = `form-message form-message--${kind}`;
    el.hidden = !text;
  }
}

/* =====================================================================
   Контроллер
   ===================================================================== */
const view = new OrderView('orders-tbody');

const taxiApp = (function () {
  const PAGE_SIZE = 10;

  const ACCESS = {
    guest: ['screen-home', 'screen-login', 'screen-register'],
    client: ['screen-home', 'screen-order', 'screen-orders', 'screen-order-edit', 'screen-order-view', 'screen-complaint', 'screen-error'],
    driver: ['screen-home', 'screen-orders', 'screen-order-view', 'screen-driver', 'screen-complaint'],
    admin: ['screen-home', 'screen-order', 'screen-orders', 'screen-order-edit', 'screen-order-view', 'screen-driver', 'screen-admin', 'screen-user-form', 'screen-error']
  };
  const HOME_BY_ROLE = { client: 'screen-orders', driver: 'screen-driver', admin: 'screen-admin' };

  const state = {
    orders: { filter: {}, sort: { field: 'createdAt', order: 'asc' }, loaded: PAGE_SIZE },
    users: { filter: { search: '', role: '' }, sort: { field: 'name', order: 'asc' }, loaded: PAGE_SIZE },
    selectedOrderId: null,
    editingUserId: null
  };

  const $ = id => document.getElementById(id);
  const formMessage = (form, text, kind = 'error') => view.showMessage(form.querySelector('.form-message'), text, kind);

  /* ---------- Вспомогательные ---------- */

  function nextId(collection, prefix = '') {
    const max = collection.getObjs(0, Infinity).reduce(
      (m, o) => Math.max(m, parseInt(String(o.id).replace(/\D/g, ''), 10) || 0), 0);
    return `${prefix}${max + 1}`;
  }

  function findUser(id) {
    const client = clientCollection.getObj(id);
    if (client) return { ...client, kind: 'client' };
    const driver = driverCollection.getObj(id);
    return driver ? { ...driver, kind: 'driver' } : null;
  }

  function isPhoneTaken(phone, exceptId = null) {
    const digits = phoneDigits(phone);
    if (digits === phoneDigits(ADMIN_ACCOUNT.phone)) return true;
    return [...clientCollection.getObjs(0, Infinity), ...driverCollection.getObjs(0, Infinity)]
      .some(u => u.id !== exceptId && phoneDigits(u.phone) === digits);
  }

  function findAccount(phone) {
    const digits = phoneDigits(phone);
    if (digits === phoneDigits(ADMIN_ACCOUNT.phone)) return { ...ADMIN_ACCOUNT };
    const client = clientCollection.getObjs(0, Infinity).find(c => phoneDigits(c.phone) === digits);
    if (client) return { ...client, role: 'client' };
    const driver = driverCollection.getObjs(0, Infinity).find(d => phoneDigits(d.phone) === digits);
    return driver ? { ...driver, role: 'driver' } : null;
  }

  function currentRole() {
    return currentUser ? currentUser.role : 'guest';
  }

  function canViewOrder(order) {
    if (!currentUser || !order) return false;
    if (currentUser.role === 'admin') return true;
    if (currentUser.role === 'client') return order.clientId === currentUser.id;
    return order.driverId === currentUser.id || (order.status === 'new' && !order.driverId);
  }

  /* ---------- Сессия ---------- */

  function restoreSession() {
    const saved = storage.read(STORAGE_KEYS.session);
    if (!saved || typeof saved !== 'object') return null;
    if (saved.role === 'admin') return { id: ADMIN_ACCOUNT.id, name: ADMIN_ACCOUNT.name, role: 'admin' };
    const found = saved.role === 'client' ? clientCollection.getObj(saved.id)
      : saved.role === 'driver' ? driverCollection.getObj(saved.id) : null;
    return found ? { id: found.id, name: found.name, role: saved.role } : null;
  }

  function setUser(user) {
    const validRole = user && Object.prototype.hasOwnProperty.call(ACCESS, user.role) && user.role !== 'guest';
    currentUser = validRole ? { id: user.id, name: user.name, role: user.role } : null;
    if (currentUser) storage.write(STORAGE_KEYS.session, { id: currentUser.id, role: currentUser.role });
    else storage.remove(STORAGE_KEYS.session);

    state.orders.filter = {};
    state.orders.loaded = PAGE_SIZE;
    $('orders-filter-form').reset();
    view.renderUserInterface(currentUser);
    refreshOrders();
    onRoute();
  }

  /* ---------- Заказы: выборка и отображение ---------- */

  function getVisibleOrders(filter = state.orders.filter, sort = state.orders.sort, skip = 0, top = Infinity) {
    if (!currentUser) return [];
    const f = { ...filter };
    if (currentUser.role === 'client') f.clientId = currentUser.id;
    else if (currentUser.role === 'driver') f.driverId = currentUser.id;
    return orderCollection.getObjs(skip, top, f, sort);
  }

  function refreshOrders() {
    const full = getVisibleOrders();
    const shown = full.slice(0, state.orders.loaded);
    view.renderOrders(shown);
    view.setLoadMore('orders', shown.length, full.length);
  }

  /** Точечно синхронизирует строку заказа в таблице с моделью (без полной перерисовки). */
  function syncOrderRow(id) {
    const full = getVisibleOrders();
    const idx = full.findIndex(o => o.id === id);
    const inDom = view.hasOrderRow(id);
    const st = state.orders;

    if (inDom && idx === -1) {
      view.removeOrderFromDOM(id);
      st.loaded = Math.max(0, st.loaded - 1);
    } else if (inDom) {
      view.editOrderInDOM(full[idx]);
    } else if (idx !== -1 && idx < st.loaded) {
      view.addOrderToDOM(full[idx], full);
      st.loaded += 1;
    }
    view.setLoadMore('orders', view.orderRowCount(), full.length);
  }

  function updateSortButtons() {
    const { field, order } = state.orders.sort;
    [['orders-sort-date', 'createdAt', 'Сортировать по дате'], ['orders-sort-id', 'id', 'Сортировать по номеру']]
      .forEach(([btnId, f, label]) => {
        $(btnId).textContent = f === field ? `${label} ${order === 'asc' ? '↑' : '↓'}` : label;
      });
    $('users-sort-name').textContent = `Сортировать по ФИО ${state.users.sort.order === 'asc' ? '↑' : '↓'}`;
  }

  function applyOrdersFilter() {
    const data = new FormData($('orders-filter-form'));
    const next = {
      status: data.get('status') || '',
      search: String(data.get('search') || '').trim()
    };
    // Не перерисовываем таблицу, если фильтр не изменился (иначе потеряется клик по кнопке строки).
    const prev = state.orders.filter;
    if ((prev.status || '') === next.status && (prev.search || '') === next.search) return;
    state.orders.filter = next;
    state.orders.loaded = PAGE_SIZE;
    refreshOrders();
  }

  /* ---------- Заказы: операции над моделью (API) ---------- */

  function getOrderDetails(orderId) {
    const order = orderCollection.getObj(orderId);
    if (!order) return null;
    return {
      ...order,
      order,
      client: clientCollection.getObj(order.clientId),
      driver: order.driverId ? driverCollection.getObj(order.driverId) : null
    };
  }

  function addObj(obj) {
    const client = clientCollection.getObj(obj.clientId);
    if (client && !obj.author) obj.author = client.name;
    const ok = orderCollection.addObj(obj);
    if (ok) syncOrderRow(obj.id);
    return ok;
  }

  function editObj(id, updates) {
    const ok = orderCollection.editObj(id, updates);
    if (ok) syncOrderRow(id);
    return ok;
  }

  function removeObj(id) {
    const ok = orderCollection.removeObj(id);
    if (ok) syncOrderRow(id);
    return ok;
  }

  /** skip/top задают видимое «окно»: таблица показывает первые skip+top записей. */
  function getObjs(skip = 0, top = PAGE_SIZE, filterConfig = {}, sortConfig = { field: 'createdAt', order: 'asc' }) {
    state.orders.filter = { ...filterConfig };
    state.orders.sort = { ...sortConfig };
    state.orders.loaded = Math.max(0, skip + top);
    refreshOrders();
    updateSortButtons();
    return getVisibleOrders(state.orders.filter, state.orders.sort, skip, top);
  }

  /* ---------- Клиенты / водители (админка) ---------- */

  function refreshUsers() {
    const { filter, sort, loaded } = state.users;
    const base = { search: filter.search };
    const byName = { field: 'name', order: sort.order };
    const clientsList = !filter.role || filter.role === 'client' ? clientCollection.getObjs(0, Infinity, base, byName) : [];
    const driversList = !filter.role || filter.role === 'driver' ? driverCollection.getObjs(0, Infinity, base, byName) : [];
    const dir = sort.order === 'desc' ? -1 : 1;

    const all = [
      ...clientsList.map(c => ({ ...c, kind: 'client' })),
      ...driversList.map(d => ({ ...d, kind: 'driver' }))
    ].sort((a, b) => a.name.localeCompare(b.name, 'ru') * dir);

    const shown = all.slice(0, loaded);
    view.renderAdminUsers(shown);
    view.setLoadMore('users', shown.length, all.length);
    return { clients: clientsList, drivers: driversList };
  }

  function getAdminUsers(filterConfig = {}, sortConfig = { field: 'name', order: 'asc' }) {
    const { role = '', search = '', name = '' } = filterConfig;
    state.users.filter = { role, search: search || name };
    state.users.sort = { field: 'name', order: sortConfig.order === 'desc' ? 'desc' : 'asc' };
    state.users.loaded = PAGE_SIZE;
    updateSortButtons();
    return refreshUsers();
  }

  function getStats(dateFrom = null, dateTo = null) {
    let list = driverCollection.getObjs(0, Infinity);

    if (dateFrom) {
      const from = new Date(dateFrom);
      from.setHours(0, 0, 0, 0);
      list = list.filter(d => d.createdAt >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      list = list.filter(d => d.createdAt <= to);
    }

    const dateInputs = document.querySelectorAll('#stats-form input[type="date"]');
    if (dateInputs[0] && dateFrom) dateInputs[0].value = dateFrom;
    if (dateInputs[1] && dateTo) dateInputs[1].value = dateTo;

    view.renderAdminStats(list);
    if (list.length === 0) return null;

    const totalMileage = list.reduce((sum, d) => sum + d.mileage, 0);
    const sorted = [...list].sort((a, b) => b.rating - a.rating);
    return {
      driversCount: list.length,
      totalMileage,
      avgMileage: Math.round(totalMileage / list.length),
      bestDriver: `${sorted[0].name} (${sorted[0].rating})`,
      worstDriver: `${sorted[sorted.length - 1].name} (${sorted[sorted.length - 1].rating})`,
      freeCars: list.filter(d => d.carStatus === 'free').length,
      busyCars: list.filter(d => d.carStatus !== 'free').length
    };
  }

  function refreshAdminPanel() {
    refreshUsers();
    const form = $('stats-form');
    getStats(form.elements.from.value || null, form.elements.to.value || null);
    view.renderComplaints(complaintCollection.getObjs(0, Infinity, {}, { field: 'createdAt', order: 'desc' }));
  }

  function addClient(clientObj) {
    const ok = clientCollection.addObj(clientObj);
    if (ok) refreshUsers();
    return ok;
  }

  function editClient(id, updates) {
    const ok = clientCollection.editObj(id, updates);
    if (ok) refreshUsers();
    return ok;
  }

  function removeClient(id) {
    if (orderCollection.getObjs(0, Infinity, { clientId: id }).length > 0) {
      console.warn(`Нельзя удалить клиента ${id}: существуют связанные заказы.`);
      return false;
    }
    const ok = clientCollection.removeObj(id);
    if (ok) refreshUsers();
    return ok;
  }

  function addDriver(driverObj) {
    const ok = driverCollection.addObj(driverObj);
    if (ok) refreshAdminPanel();
    return ok;
  }

  function editDriver(id, updates) {
    const ok = driverCollection.editObj(id, updates);
    if (ok) refreshAdminPanel();
    return ok;
  }

  function removeDriver(id) {
    if (orderCollection.getObjs(0, Infinity, { driverId: id }).length > 0) {
      console.warn(`Нельзя удалить водителя ${id}: за ним закреплены заказы.`);
      return false;
    }
    const ok = driverCollection.removeObj(id);
    if (ok) refreshAdminPanel();
    return ok;
  }

  /* ---------- Маршрутизация по hash ---------- */

  function navigate(screen) {
    if (location.hash === `#${screen}`) onRoute();
    else location.hash = screen;
  }

  function onRoute() {
    const hash = location.hash.slice(1);
    if (!hash) { renderScreen('screen-home'); return; }

    const target = document.getElementById(hash);
    if (!target || !target.classList.contains('screen')) {
      location.replace('#screen-home');
      return;
    }
    if (!ACCESS[currentRole()].includes(hash)) {
      location.replace(currentUser ? '#screen-home' : '#screen-login');
      return;
    }
    renderScreen(hash);
  }

  function renderScreen(screen) {
    switch (screen) {
      case 'screen-login':
        formMessage($('login-form'), '');
        break;
      case 'screen-order':
        prepareOrderForm();
        break;
      case 'screen-orders':
        refreshOrders();
        $('orders-complaint-link').hidden = !['client', 'driver'].includes(currentRole());
        break;
      case 'screen-order-view': {
        const details = getOrderDetails(state.selectedOrderId);
        if (!details || !canViewOrder(details.order)) { navigate('screen-orders'); return; }
        view.renderOrderDetails(details);
        $('view-complaint-link').hidden = !['client', 'driver'].includes(currentRole());
        break;
      }
      case 'screen-order-edit': {
        const order = orderCollection.getObj(state.selectedOrderId);
        if (!order || !canModifyOrder(order, currentUser)) { navigate('screen-orders'); return; }
        fillEditForm(order);
        break;
      }
      case 'screen-driver':
        renderDriverScreen();
        break;
      case 'screen-admin':
        refreshAdminPanel();
        break;
      case 'screen-user-form':
        prepareUserForm();
        break;
      case 'screen-complaint':
        if (state.selectedOrderId) $('complaint-order').value = state.selectedOrderId;
        formMessage($('complaint-form'), '');
        break;
      default:
        break;
    }
  }

  /* ---------- Авторизация ---------- */

  function onLoginSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get('phone') || '').trim();
    const password = String(data.get('password') || '');

    if (!phone || !password) return formMessage(form, 'Введите телефон и пароль.');
    if (!isValidPhone(phone)) return formMessage(form, 'Некорректный номер телефона.');

    const account = findAccount(phone);
    if (!account || account.password !== password) return formMessage(form, 'Неверный телефон или пароль.');

    form.reset();
    formMessage(form, '');
    setUser(account);
    navigate(HOME_BY_ROLE[account.role]);
  }

  function onRegisterSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = normalizePhone(data.get('phone'));
    const password = String(data.get('password') || '');

    if (name.length < 3) return formMessage(form, 'Укажите ФИО (не короче 3 символов).');
    if (!isValidPhone(phone)) return formMessage(form, 'Некорректный номер телефона (пример: +375291234567).');
    if (isPhoneTaken(phone)) return formMessage(form, 'Пользователь с таким телефоном уже зарегистрирован.');
    if (password.length < 4) return formMessage(form, 'Пароль должен быть не короче 4 символов.');
    if (password !== data.get('password2')) return formMessage(form, 'Пароли не совпадают.');

    const client = { id: nextId(clientCollection, 'c'), name, phone, password, createdAt: new Date() };
    if (!addClient(client)) return formMessage(form, 'Не удалось зарегистрировать пользователя.');

    form.reset();
    setUser({ ...client, role: 'client' });
    navigate('screen-order');
  }

  /* ---------- Создание заказа ---------- */

  function syncVipOptions() {
    const form = $('order-form');
    const business = form.elements.class.value === 'business';
    const vip = $('vip-options');
    vip.hidden = !business;
    vip.disabled = !business;
    if (!business) vip.querySelectorAll('input[type="checkbox"]').forEach(cb => { cb.checked = false; });
  }

  function prepareOrderForm() {
    const form = $('order-form');
    const isAdmin = currentRole() === 'admin';
    $('order-client-row').hidden = !isAdmin;
    $('order-client').disabled = !isAdmin;
    if (isAdmin) {
      const select = $('order-client');
      const selected = select.value;
      select.replaceChildren(...clientCollection.getObjs(0, Infinity, {}, { field: 'name', order: 'asc' })
        .map(c => h('option', { value: c.id, text: `${c.name} (${c.phone})` })));
      if (selected) select.value = selected;
    }
    formMessage(form, '');
    syncVipOptions();
  }

  function onOrderSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const pickup = String(data.get('pickupAddress') || '').trim();
    const delivery = String(data.get('deliveryAddress') || '').trim();
    const serviceType = data.get('class') === 'business' ? 'business' : 'economy';
    const business = serviceType === 'business';
    const preferredCar = String(data.get('pref') || '').trim();

    if (pickup.length < 3) return formMessage(form, 'Укажите адрес подачи (не короче 3 символов).');
    if (delivery.length < 3) return formMessage(form, 'Укажите адрес прибытия (не короче 3 символов).');
    if (pickup.toLowerCase() === delivery.toLowerCase()) return formMessage(form, 'Адреса подачи и прибытия совпадают.');

    const clientId = currentRole() === 'admin' ? String(data.get('clientId') || '') : currentUser.id;
    const client = clientCollection.getObj(clientId);
    if (!client) return formMessage(form, 'Выберите клиента.');

    if (driverCollection.getObjs(0, Infinity, { carStatus: 'free' }).length === 0) {
      navigate('screen-error');
      return;
    }

    const options = {
      childSeat: data.has('childseat'),
      music: business && data.has('music'),
      movies: business && data.has('movies'),
      drinks: business && data.has('drinks'),
      snacks: business && data.has('snacks')
    };

    const order = {
      id: nextId(orderCollection),
      description: `Поездка по адресу ${delivery}`,
      createdAt: new Date(),
      author: client.name,
      clientId,
      driverId: null,
      pickupAddress: pickup,
      deliveryAddress: delivery,
      serviceType,
      status: 'new',
      price: calcPrice(serviceType, options),
      options,
      preferredCar
    };

    if (!addObj(order)) return formMessage(form, 'Не удалось создать заказ: проверьте введённые данные.');

    form.reset();
    syncVipOptions();
    view.showMessage($('orders-message'), `Заказ №${order.id} создан. Стоимость: ${order.price.toFixed(2)} BYN.`, 'success');
    navigate('screen-orders');
  }

  /* ---------- Редактирование заказа ---------- */

  function fillEditForm(order) {
    const form = $('edit-order-form');
    const isAdmin = currentRole() === 'admin';
    form.elements.pickupAddress.value = order.pickupAddress;
    form.elements.deliveryAddress.value = order.deliveryAddress;

    const status = form.elements.status;
    status.value = order.status;
    Array.from(status.options).forEach(o => {
      o.disabled = !(isAdmin || o.value === order.status || o.value === 'cancelled');
    });

    $('edit-driver-row').hidden = !isAdmin;
    const driverSelect = $('edit-driver');
    driverSelect.disabled = !isAdmin;
    driverSelect.replaceChildren(
      h('option', { value: '', text: '— не назначен —' }),
      ...driverCollection.getObjs(0, Infinity, {}, { field: 'name', order: 'asc' })
        .map(d => h('option', { value: d.id, text: `${d.name} (${d.carModel})` }))
    );
    driverSelect.value = order.driverId || '';
    formMessage(form, '');
  }

  function onEditOrderSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const id = state.selectedOrderId;
    const order = orderCollection.getObj(id);
    if (!order || !canModifyOrder(order, currentUser)) return navigate('screen-orders');

    const data = new FormData(form);
    const pickup = String(data.get('pickupAddress') || '').trim();
    const delivery = String(data.get('deliveryAddress') || '').trim();
    const status = String(data.get('status') || '');
    const isAdmin = currentRole() === 'admin';

    if (pickup.length < 3 || delivery.length < 3) return formMessage(form, 'Адреса должны быть не короче 3 символов.');
    if (pickup.toLowerCase() === delivery.toLowerCase()) return formMessage(form, 'Адреса подачи и прибытия совпадают.');
    if (!isAdmin && status !== order.status && status !== 'cancelled') {
      return formMessage(form, 'Клиент может только отменить заказ.');
    }

    const updates = {
      pickupAddress: pickup,
      deliveryAddress: delivery,
      description: `Поездка по адресу ${delivery}`,
      status
    };
    if (isAdmin) {
      const driverId = String(data.get('driverId') || '') || null;
      if (['accepted', 'in_progress', 'completed'].includes(status) && !driverId) {
        return formMessage(form, 'Для выбранного статуса необходимо назначить водителя.');
      }
      updates.driverId = status === 'new' ? null : driverId;
    }

    if (!editObj(id, updates)) return formMessage(form, 'Не удалось сохранить изменения.');
    view.showMessage($('orders-message'), `Заказ №${id} обновлён.`, 'success');
    navigate('screen-orders');
  }

  /* ---------- Список заказов: делегирование ---------- */

  function onOrdersTableClick(e) {
    const link = e.target.closest('a[data-id]');
    if (link) {
      state.selectedOrderId = link.dataset.id;   // переход выполнит сам href
      return;
    }
    const delBtn = e.target.closest('button[data-delete-id]');
    if (delBtn) {
      const id = delBtn.dataset.deleteId;
      const order = orderCollection.getObj(id);
      if (!order || !canModifyOrder(order, currentUser)) return;
      if (!window.confirm(`Удалить заказ №${id}?`)) return;
      const ok = removeObj(id);
      view.showMessage($('orders-message'), ok ? `Заказ №${id} удалён.` : 'Не удалось удалить заказ.', ok ? 'success' : 'error');
    }
  }

  /* ---------- Водитель ---------- */

  function setDriverCarStatus(driverId, carStatus) {
    driverCollection.editObj(driverId, { carStatus });
  }

  function renderDriverScreen() {
    const newOrders = orderCollection.getObjs(0, Infinity, { status: 'new' }, { field: 'createdAt', order: 'asc' })
      .filter(o => !o.driverId);
    const active = currentRole() === 'driver'
      ? orderCollection.getObjs(0, Infinity, { driverId: currentUser.id }, { field: 'createdAt', order: 'asc' })
        .filter(o => o.status === 'accepted' || o.status === 'in_progress')
      : [];
    view.renderDriverOrders(newOrders, active, currentUser);
  }

  function onDriverScreenClick(e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn || currentRole() !== 'driver') return;

    const { action, orderId } = btn.dataset;
    const msgEl = $('driver-message');
    const order = orderCollection.getObj(orderId);
    if (!order) return view.showMessage(msgEl, 'Заказ не найден.');

    const hasActive = orderCollection.getObjs(0, Infinity, { driverId: currentUser.id })
      .some(o => o.status === 'accepted' || o.status === 'in_progress');
    let ok = false;
    let text = '';

    if (action === 'accept') {
      if (order.status !== 'new' || order.driverId) text = 'Заказ уже принят другим водителем.';
      else if (hasActive) text = 'Сначала завершите или отмените текущий заказ.';
      else {
        ok = editObj(orderId, { driverId: currentUser.id, status: 'accepted' });
        if (ok) { setDriverCarStatus(currentUser.id, 'booked'); text = `Заказ №${orderId} принят.`; }
      }
    } else if (order.driverId === currentUser.id) {
      if (action === 'start' && order.status === 'accepted') {
        ok = editObj(orderId, { status: 'in_progress' });
        if (ok) { setDriverCarStatus(currentUser.id, 'busy'); text = `Поездка по заказу №${orderId} начата.`; }
      } else if (action === 'complete' && order.status === 'in_progress') {
        ok = editObj(orderId, { status: 'completed' });
        if (ok) { setDriverCarStatus(currentUser.id, 'free'); text = `Заказ №${orderId} завершён.`; }
      } else if (action === 'cancel' && (order.status === 'accepted' || order.status === 'in_progress')) {
        ok = editObj(orderId, { status: 'cancelled' });
        if (ok) { setDriverCarStatus(currentUser.id, 'free'); text = `Вы отказались от заказа №${orderId}.`; }
      }
    }

    view.showMessage(msgEl, text || 'Действие недоступно.', ok ? 'success' : 'error');
    renderDriverScreen();
  }

  /* ---------- Администратор: пользователи ---------- */

  function prepareUserForm() {
    const form = $('user-form');
    const editing = state.editingUserId ? findUser(state.editingUserId) : null;
    if (state.editingUserId && !editing) { state.editingUserId = null; }

    form.reset();
    $('user-form-title').textContent = editing ? 'Редактирование пользователя' : 'Новый пользователь';
    form.elements.role.value = editing ? editing.kind : 'client';
    form.elements.role.disabled = Boolean(editing);
    form.elements.password.required = !editing;
    $('uf-password-hint').hidden = !editing;

    if (editing) {
      form.elements.name.value = editing.name;
      form.elements.phone.value = editing.phone;
      if (editing.kind === 'driver') {
        form.elements.carModel.value = editing.carModel;
        form.elements.rating.value = editing.rating;
        form.elements.mileage.value = editing.mileage;
        form.elements.carStatus.value = editing.carStatus;
      }
    }
    syncUserFormRole();
    formMessage(form, '');
  }

  function syncUserFormRole() {
    const form = $('user-form');
    const isDriver = form.elements.role.value === 'driver';
    $('driver-fields').hidden = !isDriver;
    $('driver-fields').disabled = !isDriver;
  }

  function onUserFormSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const editing = state.editingUserId ? findUser(state.editingUserId) : null;
    const kind = editing ? editing.kind : (data.get('role') === 'driver' ? 'driver' : 'client');

    const name = String(data.get('name') || '').trim();
    const phone = normalizePhone(data.get('phone'));
    const password = String(data.get('password') || '');

    if (name.length < 3) return formMessage(form, 'Укажите ФИО (не короче 3 символов).');
    if (!isValidPhone(phone)) return formMessage(form, 'Некорректный номер телефона (пример: +375291234567).');
    if (isPhoneTaken(phone, editing ? editing.id : null)) return formMessage(form, 'Этот телефон уже занят.');
    if (!editing && password.length < 4) return formMessage(form, 'Пароль должен быть не короче 4 символов.');
    if (editing && password && password.length < 4) return formMessage(form, 'Пароль должен быть не короче 4 символов.');

    const fields = { name, phone };
    if (password) fields.password = password;

    if (kind === 'driver') {
      const carModel = String(data.get('carModel') || '').trim();
      const rating = Number(data.get('rating'));
      const mileage = Number(data.get('mileage'));
      if (!carModel) return formMessage(form, 'Укажите марку автомобиля.');
      if (!(rating >= 0 && rating <= 5)) return formMessage(form, 'Рейтинг должен быть от 0 до 5.');
      if (!(mileage >= 0)) return formMessage(form, 'Пробег не может быть отрицательным.');
      Object.assign(fields, { carModel, rating, mileage, carStatus: String(data.get('carStatus') || 'free') });
    }

    let ok;
    if (editing) {
      ok = kind === 'driver' ? editDriver(editing.id, fields) : editClient(editing.id, fields);
    } else {
      const id = nextId(kind === 'driver' ? driverCollection : clientCollection, kind === 'driver' ? 'd' : 'c');
      const obj = { id, ...fields, createdAt: new Date() };
      ok = kind === 'driver' ? addDriver(obj) : addClient(obj);
    }
    if (!ok) return formMessage(form, 'Не удалось сохранить пользователя: проверьте данные.');

    state.editingUserId = null;
    view.showMessage($('users-message'), editing ? 'Изменения сохранены.' : 'Пользователь добавлен.', 'success');
    navigate('screen-admin');
  }

  function onUsersTableClick(e) {
    const editBtn = e.target.closest('button[data-edit-user]');
    if (editBtn) {
      state.editingUserId = editBtn.dataset.editUser;
      navigate('screen-user-form');
      return;
    }
    const delBtn = e.target.closest('button[data-delete-user]');
    if (delBtn) {
      const id = delBtn.dataset.deleteUser;
      const user = findUser(id);
      if (!user || !window.confirm(`Удалить пользователя «${user.name}»?`)) return;
      const ok = user.kind === 'driver' ? removeDriver(id) : removeClient(id);
      view.showMessage($('users-message'),
        ok ? 'Пользователь удалён.' : 'Нельзя удалить: с пользователем связаны заказы.', ok ? 'success' : 'error');
    }
  }

  function applyUsersFilter() {
    const data = new FormData($('users-filter-form'));
    const next = { search: String(data.get('search') || '').trim(), role: String(data.get('role') || '') };
    const prev = state.users.filter;
    if (prev.search === next.search && prev.role === next.role) return;
    state.users.filter = next;
    state.users.loaded = PAGE_SIZE;
    refreshUsers();
  }

  function onStatsSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const from = form.elements.from.value || null;
    const to = form.elements.to.value || null;
    if (from && to && from > to) return formMessage(form, 'Дата «С» не может быть позже даты «По».');
    formMessage(form, '');
    getStats(from, to);
  }

  /* ---------- Жалобы ---------- */

  function onComplaintSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const orderId = String(data.get('orderId') || '').trim();
    const text = String(data.get('text') || '').trim();
    const order = orderCollection.getObj(orderId);

    if (!order) return formMessage(form, 'Заказ с таким номером не найден.');
    const own = currentRole() === 'client' ? order.clientId === currentUser.id : order.driverId === currentUser.id;
    if (!own) return formMessage(form, 'Можно пожаловаться только на свой заказ.');
    if (text.length < 5) return formMessage(form, 'Опишите проблему (не короче 5 символов).');
    if (text.length > 1000) return formMessage(form, 'Текст жалобы слишком длинный (максимум 1000 символов).');

    const complaint = {
      id: nextId(complaintCollection, 'k'),
      orderId,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      text,
      createdAt: new Date()
    };
    if (!complaintCollection.addObj(complaint)) return formMessage(form, 'Не удалось отправить жалобу.');

    form.reset();
    view.showMessage($('orders-message'), 'Жалоба отправлена.', 'success');
    navigate('screen-orders');
  }

  /* ---------- Сброс данных ---------- */

  function resetData() {
    Object.values(STORAGE_KEYS).forEach(key => storage.remove(key));
    window.location.hash = '';
    window.location.reload();
  }

  /* ---------- Подписка на события ---------- */

  function bindEvents() {
    $('login-form').addEventListener('submit', onLoginSubmit);
    $('register-form').addEventListener('submit', onRegisterSubmit);

    $('nav-auth-btn').addEventListener('click', () => { if (currentUser) setUser(null); });

    const orderForm = $('order-form');
    orderForm.addEventListener('submit', onOrderSubmit);
    orderForm.addEventListener('change', e => { if (e.target.name === 'class') syncVipOptions(); });

    const filterForm = $('orders-filter-form');
    filterForm.addEventListener('submit', e => { e.preventDefault(); applyOrdersFilter(); });
    filterForm.addEventListener('input', applyOrdersFilter);
    filterForm.addEventListener('change', applyOrdersFilter);
    const sortBy = field => () => {
      const s = state.orders.sort;
      state.orders.sort = { field, order: s.field === field && s.order === 'asc' ? 'desc' : 'asc' };
      state.orders.loaded = PAGE_SIZE;
      updateSortButtons();
      refreshOrders();
    };
    $('orders-sort-date').addEventListener('click', sortBy('createdAt'));
    $('orders-sort-id').addEventListener('click', sortBy('id'));
    $('orders-load-more').addEventListener('click', () => { state.orders.loaded += PAGE_SIZE; refreshOrders(); });
    $('orders-tbody').addEventListener('click', onOrdersTableClick);
    $('edit-order-form').addEventListener('submit', onEditOrderSubmit);

    $('screen-driver').addEventListener('click', onDriverScreenClick);

    const usersFilter = $('users-filter-form');
    usersFilter.addEventListener('submit', e => { e.preventDefault(); applyUsersFilter(); });
    usersFilter.addEventListener('input', applyUsersFilter);
    usersFilter.addEventListener('change', applyUsersFilter);
    $('users-sort-name').addEventListener('click', () => {
      state.users.sort = { field: 'name', order: state.users.sort.order === 'asc' ? 'desc' : 'asc' };
      state.users.loaded = PAGE_SIZE;
      updateSortButtons();
      refreshUsers();
    });
    $('users-add-btn').addEventListener('click', () => { state.editingUserId = null; });
    $('users-load-more').addEventListener('click', () => { state.users.loaded += PAGE_SIZE; refreshUsers(); });
    $('admin-users-tbody').addEventListener('click', onUsersTableClick);
    $('user-form').addEventListener('submit', onUserFormSubmit);
    $('user-form').addEventListener('change', e => { if (e.target.name === 'role') syncUserFormRole(); });
    $('stats-form').addEventListener('submit', onStatsSubmit);
    $('reset-data-btn').addEventListener('click', () => {
      if (window.confirm('Сбросить все данные к начальным? Изменения будут потеряны.')) resetData();
    });

    $('complaint-form').addEventListener('submit', onComplaintSubmit);
    $('view-complaint-link').addEventListener('click', () => { /* номер заказа подставит маршрутизатор */ });
    $('orders-complaint-link').addEventListener('click', () => { state.selectedOrderId = null; $('complaint-order').value = ''; });

    window.addEventListener('hashchange', onRoute);
  }

  /* ---------- Старт ---------- */

  function init() {
    // Порядок важен: заказы ссылаются на клиентов и водителей.
    [clientCollection, driverCollection, orderCollection, complaintCollection].forEach(c => c.restore());
    currentUser = restoreSession();

    view.populateFilterOptions('orders-filter-status');
    bindEvents();
    view.renderUserInterface(currentUser);
    updateSortButtons();
    refreshOrders();
    onRoute();
  }

  return {
    init,
    addObj, editObj, removeObj, getObjs, getOrderDetails,
    addClient, editClient, removeClient,
    addDriver, editDriver, removeDriver,
    getAdminUsers, getStats,
    setUser, resetData
  };
})();

/* В глобальную область попадает единственное имя — taxiApp (для отладки из консоли). */
window.taxiApp = taxiApp;

document.addEventListener('DOMContentLoaded', taxiApp.init);

})();
