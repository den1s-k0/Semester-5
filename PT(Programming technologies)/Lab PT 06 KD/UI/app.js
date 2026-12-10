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
  { id: 'c1', name: 'Иванов И.И.', phone: '+375291110101', createdAt: new Date('2026-11-01T10:00:00') },
  { id: 'c2', name: 'Сидорова А.В.', phone: '+375291110102', createdAt: new Date('2026-11-02T10:15:00') },
  { id: 'c3', name: 'Кузнецов М.А.', phone: '+375291110103', createdAt: new Date('2026-11-03T10:30:00') },
  { id: 'c4', name: 'Попова Е.С.', phone: '+375291110104', createdAt: new Date('2026-11-04T10:45:00') },
  { id: 'c5', name: 'Смирнов О.П.', phone: '+375291110105', createdAt: new Date('2026-11-05T11:00:00') },
  { id: 'c6', name: 'Волкова Н.Д.', phone: '+375291110106', createdAt: new Date('2026-11-06T11:15:00') },
  { id: 'c7', name: 'Лебедев К.Н.', phone: '+375291110107', createdAt: new Date('2026-11-07T11:30:00') },
  { id: 'c8', name: 'Соколова И.Р.', phone: '+375291110108', createdAt: new Date('2026-11-08T11:45:00') },
  { id: 'c9', name: 'Никитин А.С.', phone: '+375291110109', createdAt: new Date('2026-11-09T12:00:00') },
  { id: 'c10', name: 'Егорова Т.В.', phone: '+375291110110', createdAt: new Date('2026-11-10T12:15:00') },
  { id: 'c11', name: 'Павлов В.М.', phone: '+375291110111', createdAt: new Date('2026-11-11T12:30:00') },
  { id: 'c12', name: 'Филиппова Д.К.', phone: '+375291110112', createdAt: new Date('2026-11-12T12:45:00') },
  { id: 'c13', name: 'Тарасов Р.И.', phone: '+375291110113', createdAt: new Date('2026-11-13T13:00:00') },
  { id: 'c14', name: 'Зайцева О.Л.', phone: '+375291110114', createdAt: new Date('2026-11-14T13:15:00') },
  { id: 'c15', name: 'Данилов С.Е.', phone: '+375291110115', createdAt: new Date('2026-11-15T13:30:00') },
  { id: 'c16', name: 'Комарова Е.А.', phone: '+375291110116', createdAt: new Date('2026-11-16T13:45:00') },
  { id: 'c17', name: 'Мельник Н.П.', phone: '+375291110117', createdAt: new Date('2026-11-17T14:00:00') },
  { id: 'c18', name: 'Ковалёв Д.С.', phone: '+375291110118', createdAt: new Date('2026-11-18T14:15:00') },
  { id: 'c19', name: 'Григорьева А.М.', phone: '+375291110119', createdAt: new Date('2026-11-19T14:30:00') },
  { id: 'c20', name: 'Алексеев В.Г.', phone: '+375291110120', createdAt: new Date('2026-11-20T14:45:00') }
];
let drivers = [
  { id: 'd1', name: 'Петров П.П.', phone: '+375297650101', carModel: 'Mercedes E200', rating: 4.9, mileage: 450, carStatus: 'busy', createdAt: new Date('2026-10-01T09:00:00') },
  { id: 'd2', name: 'Козлов Д.С.', phone: '+375297650102', carModel: 'VW Polo', rating: 4.7, mileage: 380, carStatus: 'busy', createdAt: new Date('2026-10-02T09:00:00') },
  { id: 'd3', name: 'Морозов В.И.', phone: '+375297650103', carModel: 'BMW 520i', rating: 4.8, mileage: 410, carStatus: 'busy', createdAt: new Date('2026-10-03T09:00:00') },
  { id: 'd4', name: 'Фёдоров С.А.', phone: '+375297650104', carModel: 'Kia Rio', rating: 4.6, mileage: 310, carStatus: 'free', createdAt: new Date('2026-10-04T09:00:00') },
  { id: 'd5', name: 'Гусев А.А.', phone: '+375297650105', carModel: 'Hyundai Solaris', rating: 4.5, mileage: 290, carStatus: 'free', createdAt: new Date('2026-10-05T09:00:00') },
  { id: 'd6', name: 'Орлов Н.В.', phone: '+375297650106', carModel: 'Renault Logan', rating: 4.4, mileage: 275, carStatus: 'free', createdAt: new Date('2026-10-06T09:00:00') },
  { id: 'd7', name: 'Захаров П.П.', phone: '+375297650107', carModel: 'Audi A6', rating: 4.9, mileage: 520, carStatus: 'booked', createdAt: new Date('2026-10-07T09:00:00') },
  { id: 'd8', name: 'Максимов Д.О.', phone: '+375297650108', carModel: 'Skoda Rapid', rating: 4.3, mileage: 240, carStatus: 'free', createdAt: new Date('2026-10-08T09:00:00') },
  { id: 'd9', name: 'Борисов И.С.', phone: '+375297650109', carModel: 'VW Jetta', rating: 4.7, mileage: 360, carStatus: 'free', createdAt: new Date('2026-10-09T09:00:00') },
  { id: 'd10', name: 'Крылов А.Д.', phone: '+375297650110', carModel: 'Kia Cerato', rating: 4.2, mileage: 195, carStatus: 'free', createdAt: new Date('2026-10-10T09:00:00') },
  { id: 'd11', name: 'Сидоров С.С.', phone: '+375297650111', carModel: 'Lada Vesta', rating: 3.2, mileage: 120, carStatus: 'free', createdAt: new Date('2026-10-11T09:00:00') },
  { id: 'd12', name: 'Романов Е.В.', phone: '+375297650112', carModel: 'Toyota Camry', rating: 4.8, mileage: 430, carStatus: 'booked', createdAt: new Date('2026-10-12T09:00:00') },
  { id: 'd13', name: 'Тихонов М.П.', phone: '+375297650113', carModel: 'Hyundai Accent', rating: 4.5, mileage: 285, carStatus: 'free', createdAt: new Date('2026-10-13T09:00:00') },
  { id: 'd14', name: 'Белов К.А.', phone: '+375297650114', carModel: 'Skoda Octavia', rating: 4.6, mileage: 340, carStatus: 'free', createdAt: new Date('2026-10-14T09:00:00') },
  { id: 'd15', name: 'Громов В.С.', phone: '+375297650115', carModel: 'Nissan Almera', rating: 4.1, mileage: 180, carStatus: 'free', createdAt: new Date('2026-10-15T09:00:00') },
  { id: 'd16', name: 'Савин И.Н.', phone: '+375297650116', carModel: 'Ford Focus', rating: 4.4, mileage: 260, carStatus: 'free', createdAt: new Date('2026-10-16T09:00:00') },
  { id: 'd17', name: 'Медведев О.Р.', phone: '+375297650117', carModel: 'Geely Emgrand', rating: 4.7, mileage: 390, carStatus: 'free', createdAt: new Date('2026-10-17T09:00:00') },
  { id: 'd18', name: 'Ершов Т.Д.', phone: '+375297650118', carModel: 'Geely Tugella', rating: 4.9, mileage: 480, carStatus: 'booked', createdAt: new Date('2026-10-18T09:00:00') },
  { id: 'd19', name: 'Фомин А.Л.', phone: '+375297650119', carModel: 'VW Passat', rating: 4.6, mileage: 330, carStatus: 'free', createdAt: new Date('2026-10-19T09:00:00') },
  { id: 'd20', name: 'Давыдов С.М.', phone: '+375297650120', carModel: 'Kia K5', rating: 4.8, mileage: 415, carStatus: 'free', createdAt: new Date('2026-10-20T09:00:00') }
];

class BaseCollection {
  #items;

  constructor(items = []) {
    this.#items = Array.isArray(items) ? [...items] : [];
  }

  _getRawItems() {
    return this.#items;
  }

  _findIndexById(id) {
    return this.#items.findIndex(item => item.id === id);
  }

  validateObj(obj) {
    return Boolean(obj && typeof obj === 'object' && typeof obj.id === 'string' && obj.id.trim() !== '');
  }

  getObjs(skip = 0, top = 10, filterConfig = {}, sortConfig = { field: 'createdAt', order: 'asc' }) {
    if (typeof skip !== 'number' || skip < 0 || typeof top !== 'number' || top < 0) return [];

    let result = [...this.#items];

    if (filterConfig && typeof filterConfig === 'object' && Object.keys(filterConfig).length > 0) {
      result = result.filter(item =>
        Object.entries(filterConfig).every(([key, value]) => {
          if (value === undefined || value === null || value === '') return true;
          if (key === 'createdAt' && value instanceof Date) {
            return item.createdAt.getTime() === value.getTime();
          }
          if (typeof item[key] === 'string' && typeof value === 'string' && key === 'name') {
            return item[key].toLowerCase().includes(value.toLowerCase());
          }
          return item[key] === value;
        })
      );
    }

    const field = sortConfig?.field || 'createdAt';
    const dir = sortConfig?.order === 'desc' ? -1 : 1;

    result.sort((a, b) => {
      if (field === 'id') return (Number(a.id) - Number(b.id)) * dir;
      if (a[field] < b[field]) return -1 * dir;
      if (a[field] > b[field]) return 1 * dir;
      return 0;
    });

    return result.slice(skip, skip + top);
  }

  getObj(id) {
    if (typeof id !== 'string' || id.trim() === '') return null;
    return this.#items.find(item => item.id === id) || null;
  }

  addObj(obj) {
    if (!this.validateObj(obj)) return false;
    if (this._findIndexById(obj.id) !== -1) return false;
    this.#items.push({ ...obj });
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
    return true;
  }

  removeObj(id) {
    if (typeof id !== 'string' || id.trim() === '') return false;
    const index = this._findIndexById(id);
    if (index === -1) return false;
    this.#items.splice(index, 1);
    return true;
  }

  addAll(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(item => !this.addObj(item));
  }

  clear() {
    this.#items = [];
  }

  get size() {
    return this.#items.length;
  }
}

class ClientCollection extends BaseCollection {
  validateObj(obj) {
    return (
      super.validateObj(obj) &&
      typeof obj.name === 'string' && obj.name.trim().length > 0 &&
      typeof obj.phone === 'string' && /^\+?\d{7,15}$/.test(obj.phone.replace(/[\s()-]/g, '')) &&
      obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime())
    );
  }
}

class DriverCollection extends BaseCollection {
  validateObj(obj) {
    const validCarStatuses = ['free', 'busy', 'booked'];
    return (
      super.validateObj(obj) &&
      typeof obj.name === 'string' && obj.name.trim().length > 0 &&
      typeof obj.phone === 'string' && obj.phone.trim().length > 0 &&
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

  constructor(orders = [], clientsCollection, driversCollection) {
    super(orders);
    this.#clientsRef = clientsCollection;
    this.#driversRef = driversCollection;
  }

  validateObj(obj) {
    const validServiceTypes = ['economy', 'business'];
    const validStatuses = ['new', 'accepted', 'in_progress', 'completed', 'cancelled'];

    const clientExists = this.#clientsRef ? Boolean(this.#clientsRef.getObj(obj.clientId)) : true;
    const driverValid = obj.driverId === null || obj.driverId === undefined ||
      (typeof obj.driverId === 'string' && (this.#driversRef ? Boolean(this.#driversRef.getObj(obj.driverId)) : true));

    return (
      super.validateObj(obj) &&
      typeof obj.description === 'string' && obj.description.length > 0 && obj.description.length < 200 &&
      obj.createdAt instanceof Date && !isNaN(obj.createdAt.getTime()) &&
      typeof obj.author === 'string' && obj.author.trim().length > 0 &&
      typeof obj.clientId === 'string' && clientExists &&
      driverValid &&
      typeof obj.pickupAddress === 'string' && obj.pickupAddress.trim() !== '' &&
      typeof obj.deliveryAddress === 'string' && obj.deliveryAddress.trim() !== '' &&
      validServiceTypes.includes(obj.serviceType) &&
      validStatuses.includes(obj.status) &&
      typeof obj.price === 'number' && obj.price >= 0
    );
  }

  editObj(id, updates) {
    if (updates && ('author' in updates || 'clientId' in updates)) return false;
    return super.editObj(id, updates);
  }
}


let currentUser = {
  id: 'admin1',
  name: 'Иванов И.И.',
  role: 'admin'
};

class OrderView {
  #tbody;
  #adminUsersTbody;
  #statusLabels = {
    'new': 'Новый',
    'accepted': 'Принят',
    'in_progress': 'В пути',
    'completed': 'Завершён',
    'cancelled': 'Отменён'
  };

  constructor(tbodyId, adminUsersTbodyId = 'admin-users-tbody') {
    this.#tbody = document.getElementById(tbodyId);
    this.#adminUsersTbody = document.getElementById(adminUsersTbodyId);
  }

  #createOrderRow(order) {
    const tr = document.createElement('tr');
    tr.dataset.orderId = order.id;

    const cellsData = [
      order.id,
      order.pickupAddress || '—',
      order.deliveryAddress || '—',
      order.serviceType === 'business' ? 'Бизнес' : 'Эконом',
      this.#statusLabels[order.status] || order.status
    ];

    cellsData.forEach(text => {
      const td = document.createElement('td');
      td.textContent = text;
      tr.appendChild(td);
    });

    const actionsTd = document.createElement('td');
    let actionButtons = `<a class="btn btn--small" href="#screen-order-view" data-id="${order.id}">Просмотр</a>`;

    const isEditableStatus = order.status === 'new' || order.status === 'accepted';
    if (currentUser && isEditableStatus) {
      const isAdmin = currentUser.role === 'admin';
      const isClientOwner = currentUser.role === 'client' && order.clientId === currentUser.id;

      if (isAdmin || isClientOwner) {
        actionButtons += ` <a class="btn btn--small btn--ghost" href="#screen-order-edit" data-id="${order.id}">Ред.</a>`;
        actionButtons += ` <button type="button" class="btn btn--small btn--danger" data-delete-id="${order.id}">Удалить</button>`;
      }
    }

    actionsTd.innerHTML = actionButtons;
    tr.appendChild(actionsTd);
    return tr;
  }

  renderOrders(ordersList) {
    if (!this.#tbody) return;
    this.#tbody.innerHTML = '';

    if (!ordersList || ordersList.length === 0) {
      this.#tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Заказы не найдены</td></tr>';
      return;
    }

    ordersList.forEach(order => this.#tbody.appendChild(this.#createOrderRow(order)));
  }

  renderAdminUsers(clientsList, driversList) {
    const tbody = this.#adminUsersTbody || document.querySelector('#screen-admin .data-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const unifiedUsers = [
      ...clientsList.map(c => ({ id: c.id, name: c.name, role: 'Клиент', phone: c.phone })),
      ...driversList.map(d => ({ id: d.id, name: d.name, role: `Водитель (${d.carModel}, ★${d.rating})`, phone: d.phone }))
    ];

    if (unifiedUsers.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Пользователи не найдены</td></tr>';
      return;
    }

    unifiedUsers.forEach(u => {
      const tr = document.createElement('tr');
      tr.dataset.userId = u.id;
      tr.innerHTML = `
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.role}</td>
        <td>${u.phone}</td>
        <td>
          <button type="button" class="btn btn--small btn--ghost" data-edit-user="${u.id}">Редактировать</button>
          <button type="button" class="btn btn--small btn--danger" data-delete-user="${u.id}">Удалить</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  renderAdminStats(driversList) {
    const statsList = document.querySelector('#screen-admin .stats-list');
    if (!statsList || !driversList.length) return;

    const totalMileage = driversList.reduce((sum, d) => sum + d.mileage, 0);
    const avgMileage = Math.round(totalMileage / driversList.length);
    const sortedByRating = [...driversList].sort((a, b) => b.rating - a.rating);
    const bestDriver = sortedByRating[0];
    const worstDriver = sortedByRating[sortedByRating.length - 1];
    const freeCars = driversList.filter(d => d.carStatus === 'free').length;
    const bookedCars = driversList.filter(d => d.carStatus === 'booked' || d.carStatus === 'busy').length;

    statsList.innerHTML = `
      <li>Суммарный пробег всех водителей за период: <strong>${totalMileage} км</strong></li>
      <li>Средний пробег на водителя: <strong>${avgMileage} км</strong></li>
      <li>Водитель с максимальным рейтингом: <strong>${bestDriver.name} (${bestDriver.rating})</strong></li>
      <li>Водитель с минимальным рейтингом: <strong>${worstDriver.name} (${worstDriver.rating})</strong></li>
      <li>Свободных автомобилей: <strong>${freeCars}</strong></li>
      <li>Занятых/забронированных автомобилей: <strong>${bookedCars}</strong></li>
    `;
  }

  addOrderToDOM(order, allSortedOrders) {
    if (!this.#tbody) return;

    const emptyRow = this.#tbody.querySelector('td[colspan="6"]');
    if (emptyRow) emptyRow.parentElement.remove();

    const newRow = this.#createOrderRow(order);
    const index = allSortedOrders.findIndex(o => o.id === order.id);

    if (index === -1 || index >= this.#tbody.children.length) {
      this.#tbody.appendChild(newRow);
    } else {
      this.#tbody.insertBefore(newRow, this.#tbody.children[index]);
    }
  }

  removeOrderFromDOM(id) {
    if (!this.#tbody) return;
    const row = this.#tbody.querySelector(`tr[data-order-id="${id}"]`);
    if (row) row.remove();

    if (this.#tbody.children.length === 0) {
      this.#tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Заказы не найдены</td></tr>';
    }
  }

  editOrderInDOM(updatedOrder) {
    if (!this.#tbody) return;
    const oldRow = this.#tbody.querySelector(`tr[data-order-id="${updatedOrder.id}"]`);
    if (oldRow) {
      oldRow.replaceWith(this.#createOrderRow(updatedOrder));
    }
  }

  renderUserInterface(user) {
    const userInfoEl = document.getElementById('user-info');
    const authBtn = document.getElementById('nav-auth-btn');
    const navOrder = document.getElementById('nav-order');
    const navDriver = document.getElementById('nav-driver');
    const navAdmin = document.getElementById('nav-admin');
    const navOrders = document.getElementById('nav-orders');
    const heroOrderBtn = document.getElementById('hero-order-btn');

    if (user) {
      if (userInfoEl) userInfoEl.textContent = `Пользователь: ${user.name}`;
      if (authBtn) {
        authBtn.textContent = 'Выйти';
        authBtn.href = '#screen-home';
      }
      if (navOrders) navOrders.style.display = '';
      if (navOrder) navOrder.style.display = (user.role === 'client' || user.role === 'admin') ? '' : 'none';
      if (heroOrderBtn) heroOrderBtn.style.display = (user.role === 'client' || user.role === 'admin') ? '' : 'none';
      if (navDriver) navDriver.style.display = (user.role === 'driver' || user.role === 'admin') ? '' : 'none';
      if (navAdmin) navAdmin.style.display = (user.role === 'admin') ? '' : 'none';
    } else {
      if (userInfoEl) userInfoEl.textContent = 'Гость';
      if (authBtn) {
        authBtn.textContent = 'Войти';
        authBtn.href = '#screen-login';
      }
      if (navOrders) navOrders.style.display = 'none';
      if (navOrder) navOrder.style.display = 'none';
      if (heroOrderBtn) heroOrderBtn.style.display = 'none';
      if (navDriver) navDriver.style.display = 'none';
      if (navAdmin) navAdmin.style.display = 'none';

      if (window.location.hash && window.location.hash !== '#screen-home' && window.location.hash !== '#screen-login') {
        window.location.hash = '#screen-home';
      }
    }
  }

  populateFilterOptions(selectId) {
    const select = document.getElementById(selectId);
    if (!select) return;

    select.innerHTML = '<option value="">Все статусы</option>';
    Object.entries(this.#statusLabels).forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.appendChild(option);
    });
  }
}
const clientCollection = new ClientCollection(clients);
const driverCollection = new DriverCollection(drivers);
const collection = new OrderCollection(orders, clientCollection, driverCollection);
const view = new OrderView('orders-tbody');

const taxiApp = (function () {
  let currentFilter = {};
  let currentSort = { field: 'createdAt', order: 'asc' };
  
  function getAdminUsers(filterConfig = {}, sortConfig = { field: 'name', order: 'asc' }) {
    const { role, ...baseFilter } = filterConfig;

    let clientsList = (!role || role === 'client')
      ? clientCollection.getObjs(0, 100, baseFilter, sortConfig)
      : [];

    let driversList = (!role || role === 'driver')
      ? driverCollection.getObjs(0, 100, baseFilter, sortConfig)
      : [];

    view.renderAdminUsers(clientsList, driversList);
    return { clients: clientsList, drivers: driversList };
  }

  function getStats(dateFrom = null, dateTo = null) {
    let list = driverCollection.getObjs(0, 100);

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

    const dateInputs = document.querySelectorAll('#screen-admin input[type="date"]');
    if (dateInputs[0] && dateFrom) dateInputs[0].value = dateFrom;
    if (dateInputs[1] && dateTo) dateInputs[1].value = dateTo;

    if (list.length === 0) {
      const statsList = document.querySelector('#screen-admin .stats-list');
      if (statsList) {
        statsList.innerHTML = '<li>За выбранный период данных о водителях нет.</li>';
      }
      return null;
    }

    view.renderAdminStats(list);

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

  function getOrdersForCurrentUser(extraFilter = currentFilter, sortConfig = currentSort, skip = 0, top = 100) {
    const filter = { ...extraFilter };
    if (currentUser) {
      if (currentUser.role === 'client') {
        filter.clientId = currentUser.id;
      } else if (currentUser.role === 'driver') {
        filter.driverId = currentUser.id;
      }
    }
    return collection.getObjs(skip, top, filter, sortConfig);
  }

  function refreshAdminPanel() {
    view.renderAdminUsers(
      clientCollection.getObjs(0, 100),
      driverCollection.getObjs(0, 100)
    );
    view.renderAdminStats(driverCollection.getObjs(0, 100));
  }

  function init() {
    view.renderUserInterface(currentUser);
    view.populateFilterOptions('orders-filter-status');
    view.renderOrders(getOrdersForCurrentUser());
    refreshAdminPanel();
  }

  function addClient(clientObj) {
    const ok = clientCollection.addObj(clientObj);
    if (ok) refreshAdminPanel();
    return ok;
  }

  function editClient(id, updates) {
    const ok = clientCollection.editObj(id, updates);
    if (ok) refreshAdminPanel();
    return ok;
  }

  function removeClient(id) {
    const hasActiveOrders = collection.getObjs(0, 100, { clientId: id }).length > 0;
    if (hasActiveOrders) {
      console.warn(`Нельзя удалить клиента ${id}: существуют связанные заказы.`);
      return false;
    }
    const ok = clientCollection.removeObj(id);
    if (ok) refreshAdminPanel();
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
    const hasOrders = collection.getObjs(0, 100, { driverId: id }).length > 0;
    if (hasOrders) {
      console.warn(`Нельзя удалить водителя ${id}: за ним закреплены заказы.`);
      return false;
    }
    const ok = driverCollection.removeObj(id);
    if (ok) refreshAdminPanel();
    return ok;
  }

  function getOrderDetails(orderId) {
    const order = collection.getObj(orderId);
    if (!order) return null;
    return {
      ...order,
      client: clientCollection.getObj(order.clientId),
      driver: order.driverId ? driverCollection.getObj(order.driverId) : null
    };
  }

  function addObj(obj) {
    const client = clientCollection.getObj(obj.clientId);
    if (client && !obj.author) obj.author = client.name;
    const isAdded = collection.addObj(obj);
    if (isAdded) {
      const visibleOrders = getOrdersForCurrentUser();
      const addedOrder = collection.getObj(obj.id);
      if (visibleOrders.some(o => o.id === obj.id)) {
        view.addOrderToDOM(addedOrder, visibleOrders);
      }
    }
    return isAdded;
  }

  function editObj(id, updates) {
    const isEdited = collection.editObj(id, updates);
    if (isEdited) {
      const updatedOrder = collection.getObj(id);
      const visibleOrders = getOrdersForCurrentUser();
      if (visibleOrders.some(o => o.id === id)) {
        view.editOrderInDOM(updatedOrder);
      } else {
        view.removeOrderFromDOM(id);
      }
    }
    return isEdited;
  }

  function removeObj(id) {
    const isRemoved = collection.removeObj(id);
    if (isRemoved) view.removeOrderFromDOM(id);
    return isRemoved;
  }

  function getObjs(skip = 0, top = 100, filterConfig = {}, sortConfig = { field: 'createdAt', order: 'asc' }) {
    currentFilter = { ...filterConfig };
    currentSort = { ...sortConfig };
    const filtered = getOrdersForCurrentUser(currentFilter, currentSort, skip, top);
    view.renderOrders(filtered);
    return filtered;
  }

  function setUser(user) {
    currentUser = user;
    currentFilter = {};
    view.renderUserInterface(currentUser);
    view.renderOrders(getOrdersForCurrentUser());
  }

  return {
    init,
    addObj, editObj, removeObj, getObjs, getOrderDetails,
    addClient, editClient, removeClient,
    addDriver, editDriver, removeDriver,
    getAdminUsers, getStats,
    setUser
  };
})();

Object.assign(window, {
  taxiApp,
  collection,
  clientCollection,
  driverCollection,
  addObj: taxiApp.addObj,
  removeObj: taxiApp.removeObj,
  editObj: taxiApp.editObj,
  getObjs: taxiApp.getObjs,
  getOrderDetails: taxiApp.getOrderDetails,
  addClient: taxiApp.addClient,
  editClient: taxiApp.editClient,
  removeClient: taxiApp.removeClient,
  addDriver: taxiApp.addDriver,
  editDriver: taxiApp.editDriver,
  removeDriver: taxiApp.removeDriver,
  setUser: taxiApp.setUser,
  getAdminUsers: taxiApp.getAdminUsers,
  getStats: taxiApp.getStats

});

window.runAllTests = function () {
  window.location.hash = '#screen-orders';
  console.log('--- Тест заказов ---');
  console.log('getObjs:', getObjs(0, 5, { status: 'new' }), getObjs(-1, 5));
  console.log('getObj:', collection.getObj('1'), collection.getObj('999'));
  getObjs(0, 100);
  console.log('addObj (валидный):', addObj({
    id: '21', description: 'Тест', createdAt: new Date(), author: 'Иванов И.И.',
    clientId: 'c1', driverId: 'd1',
    pickupAddress: 'ул. Ленина, 1', deliveryAddress: 'ул. Кирова, 2',
    serviceType: 'economy', status: 'new', price: 10
  }));
  console.log('getOrderDetails(21):', getOrderDetails('21'));
  console.log('editObj:', editObj('21', { status: 'completed' }), editObj('21', { clientId: 'c2' }));
  console.log('removeObj:', removeObj('21'), removeObj('999'));

  console.log('--- Тест клиентов и водителей (Админка) ---');
  console.log('addClient:', addClient({ id: 'c21', name: 'Тестов Т.Т.', phone: '+375291119988', createdAt: new Date() }));
  console.log('editClient:', editClient('c21', { phone: '+375291119977' }));
  console.log('removeClient (занятый c1):', removeClient('c1'));
  console.log('removeClient (свободный c21):', removeClient('c21'));

  console.log('addDriver:', addDriver({ id: 'd21', name: 'Водителев В.В.', phone: '+375297659988', carModel: 'Tesla Model 3', rating: 5.0, mileage: 100, carStatus: 'free', createdAt: new Date() }));
  console.log('editDriver:', editDriver('d21', { rating: 4.9, mileage: 150 }));
  console.log('removeDriver (занятый d1):', removeDriver('d1'));
  console.log('removeDriver (свободный d21):', removeDriver('d21'));

  setUser(null);
  setUser({ id: 'admin1', name: 'Иванов И.И.', role: 'admin' });
  window.location.hash = '#screen-admin';
};

document.addEventListener('DOMContentLoaded', () => {
  taxiApp.init();
});


