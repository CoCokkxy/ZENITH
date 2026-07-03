'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Language = 'en' | 'zh';

interface I18nStore {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useI18n = create<I18nStore>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'clothes-never-come-i18n',
    }
  )
);

export const translations = {
  en: {
    // Navbar
    shop: 'Shop',
    cart: 'Cart',
    orders: 'Orders',

    // Home
    newArrivals: 'New Arrivals',
    discoverTrends: 'Discover the latest trends in fast fashion',

    // Product Card
    addToCart: 'Add to Cart',

    // Cart
    yourCartIsEmpty: 'Your cart is empty',
    addSomeItems: 'Add some items to get started',
    startShopping: 'Start Shopping',
    remove: 'Remove',
    shoppingCart: 'Shopping Cart',
    orderSummary: 'Order Summary',
    subtotal: 'Subtotal',
    shipping: 'Shipping',
    free: 'Free',
    total: 'Total',
    proceedToCheckout: 'Proceed to Checkout',
    size: 'Size',
    qty: 'Qty',

    // Checkout
    checkout: 'Checkout',
    shippingAddress: 'Shipping Address',
    fullName: 'Full Name',
    streetAddress: 'Street Address',
    city: 'City',
    zipCode: 'ZIP Code',
    country: 'Country',
    paymentMethod: 'Payment Method',
    demoNotice: 'This is a demo store. No actual payment will be processed.',
    creditCard: 'Credit Card',
    paypal: 'PayPal',
    pay: 'Pay',
    processing: 'Processing...',

    // Orders
    noOrdersYet: 'No orders yet',
    startShoppingToCreate: 'Start shopping to create your first order',
    yourOrders: 'Your Orders',
    items: 'items',
    orderedOn: 'Ordered on',
    inTransit: 'In Transit',

    // Order Detail
    orderNotFound: 'Order not found',
    backToOrders: 'Back to Orders',
    deliveryTracker: 'Delivery Tracker',
    orderDetails: 'Order Details',
    order: 'Order',

    // Delivery Tracker
    orderPlaced: 'Order Placed',
    orderReceived: 'Your order has been received',
    processingStatus: 'Processing',
    preparingItems: 'Preparing your items',
    shippedStatus: 'Shipped',
    packageDispatched: 'Package dispatched from warehouse',
    outForDelivery: 'Out for Delivery',
    onItsWay: 'Your order is on its way',
    onTheRoad: 'On the Road',
    driverSearching: 'Driver is searching for your address...',
    packageInTransit: 'Your package is in transit...',
    almostThere: 'Almost there! Just a bit further...',
    heavyTraffic: 'Driver encountered heavy traffic...',
    scenicRoute: 'Taking a scenic route to your location...',
    donuts: 'The delivery truck is doing donuts in the parking lot...',
    exploringCity: 'Your package is exploring the city...',
    driverCoffee: 'Driver stopped for coffee...',
    freshAir: 'Package is enjoying the fresh air...',
    clothesOnWay: 'Your clothes are on their way...',

    // Product Detail
    productNotFound: 'Product not found',
    backToShop: 'Back to Shop',
    color: 'Color',
    selectSize: 'Select Size',
    shippingNote: 'Shipping Note',
    standardDelivery: 'Standard delivery takes 5-7 business days. Actually, who knows? Just trust the process.',

    // Categories
    all: 'All',
    tshirts: 'T-Shirts',
    pants: 'Pants',
    skirts: 'Skirts',
    jackets: 'Jackets',
    dresses: 'Dresses',
    hoodies: 'Hoodies',
    shirts: 'Shirts',
    accessories: 'Accessories',
    sports: 'Sports',
  },
  zh: {
    // Navbar
    shop: '商店',
    cart: '购物车',
    orders: '订单',

    // Home
    newArrivals: '新品上市',
    discoverTrends: '探索快时尚最新潮流',

    // Product Card
    addToCart: '加入购物车',

    // Cart
    yourCartIsEmpty: '购物车是空的',
    addSomeItems: '添加一些商品开始购物吧',
    startShopping: '开始购物',
    remove: '移除',
    shoppingCart: '购物车',
    orderSummary: '订单摘要',
    subtotal: '小计',
    shipping: '运费',
    free: '免费',
    total: '总计',
    proceedToCheckout: '去结账',
    size: '尺码',
    qty: '数量',

    // Checkout
    checkout: '结账',
    shippingAddress: '收货地址',
    fullName: '姓名',
    streetAddress: '街道地址',
    city: '城市',
    zipCode: '邮编',
    country: '国家',
    paymentMethod: '支付方式',
    demoNotice: '这是一个演示商店，不会扣除任何费用。',
    creditCard: '信用卡',
    paypal: 'PayPal',
    pay: '支付',
    processing: '处理中...',

    // Orders
    noOrdersYet: '暂无订单',
    startShoppingToCreate: '开始购物创建您的第一个订单',
    yourOrders: '您的订单',
    items: '件商品',
    orderedOn: '下单时间',
    inTransit: '运输中',

    // Order Detail
    orderNotFound: '订单未找到',
    backToOrders: '返回订单',
    deliveryTracker: '配送追踪',
    orderDetails: '订单详情',
    order: '订单',

    // Delivery Tracker
    orderPlaced: '已下单',
    orderReceived: '您的订单已收到',
    processingStatus: '处理中',
    preparingItems: '正在准备您的商品',
    shippedStatus: '已发货',
    packageDispatched: '包裹已从仓库发出',
    outForDelivery: '正在派送',
    onItsWay: '您的订单正在路上',
    onTheRoad: '配送中',
    driverSearching: '司机正在寻找您的地址...',
    packageInTransit: '您的包裹正在运输中...',
    almostThere: '快到了！再等等...',
    heavyTraffic: '司机遇到了堵车...',
    scenicRoute: '正在走风景路线去您的位置...',
    donuts: '配送卡车在停车场绕圈圈...',
    exploringCity: '您的包裹正在探索城市...',
    driverCoffee: '司机停下来喝咖啡了...',
    freshAir: '包裹正在享受新鲜空气...',
    clothesOnWay: '您的衣服正在路上...',

    // Product Detail
    productNotFound: '商品未找到',
    backToShop: '返回商店',
    color: '颜色',
    selectSize: '选择尺码',
    shippingNote: '配送说明',
    standardDelivery: '标准配送需要5-7个工作日。其实，谁知道呢？相信过程吧。',

    // Categories
    all: '全部',
    tshirts: 'T恤',
    pants: '裤子',
    skirts: '裙子',
    jackets: '外套',
    dresses: '连衣裙',
    hoodies: '卫衣',
    shirts: '衬衫',
    accessories: '配饰',
    sports: '运动',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;
