type Field = {
  label: string;
  placeholder: string;
  validation?: {
    required: string;
    invalid?: string;
  };
};

export type Translations = {
  nav: {
    home: string;
    search: string;
    login: string;
    myAccount: string;
    wishlist: string;
    cart: string;
    logout: string;
    viewAll: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  categories: {
    title: string;
  };
  home: {
    newArrivals: string;
    bestSellers: string;
    recommended: string;
    viewAll: string;
  };
  listing: {
    sortBy: string;
    defaultSort: string;
    mostPopular: string;
    priceLowToHigh: string;
    priceHighToLow: string;
    priceLowToHighShort: string;
    priceHighToLowShort: string;
    showing: string;
    product: string;
    of: string;
    searchPlaceholder: string;
  };
  auth: {
    phone: {
      title: string;
      subtitle: string;
      phonePlaceholder: string;
      submitButton: string;
    };
    otp: {
      title: string;
      subtitle: string;
      editText: string;
      resendText: string;
      submitButton: string;
      tooManyAttempts: string;
    };
    register: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      mobileNumberLabel: string;
      countryLabel: string;
      countryPlaceholder: string;
      cityLabel: string;
      cityPlaceholder: string;
      addressLabel: string;
      addressPlaceholder: string;
      noCitiesFound: string;
      cancelButton: string;
      saveButton: string;
      termsAgreement: string;
      termsLink: string;
    };
    success: {
      loginSuccess: string;
      registerSuccess: string;
      dataAddedSuccess: string;
    };
  };
  policies: {
    title: string;
    tabs: {
      returnPolicy: string;
      shippingPolicy: string;
      termsConditions: string;
      privacyPolicy: string;
    };
    returnPolicy: Record<string, any>;
    shippingPolicy: Record<string, any>;
    termsConditions: Record<string, any>;
    privacyPolicy: Record<string, any>;
  };
  footer: {
    aboutTitle: string;
    categoriesTitle: string;
    contactTitle: string;
    copyright: string;
  };
  metadata: {
    title: string;
    description: string;
  };
  cart: Record<string, any>;
  profile: {
    myAccount: string;
    general: string;
    myOrders: string;
    personalInfo: string;
    addresses: string;
    notifications: string;
    wishlist: string;
    orders: string;
    trackOrder: string;
    returns: string;
    logout: string;
    edit: {
      title: string;
      subtitle: string;
      contactInfo: string;
      personalDetails: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phoneNote: string;
      nameLabel: string;
      namePlaceholder: string;
      birthdateLabel: string;
      birthdatePlaceholder: string;
      genderLabel: string;
      male: string;
      female: string;
      updateButton: string;
      updateSuccess: string;
      updateError: string;
    };
    addressPage: {
      title: string;
      subtitle: string;
      addAddress: string;
      editAddress: string;
      deleteAddress: string;
      anotherNameLabel: string;
      anotherNamePlaceholder: string;
      anotherPhoneLabel: string;
      anotherPhonePlaceholder: string;
      countryLabel: string;
      countryPlaceholder: string;
      cityLabel: string;
      cityPlaceholder: string;
      noCitiesFound: string;
      addressLabel: string;
      addressPlaceholder: string;
      saveButton: string;
      cancelButton: string;
      deleteConfirm: string;
      deleteConfirmButton: string;
      addSuccess: string;
      editSuccess: string;
      deleteSuccess: string;
      edit: string;
      delete: string;
      defaultAddress: string;
      error: string;
      setDefault: string;
      empty: {
        title: string;
        description: string;
        button: string;
      };
    };
  };
  orders: {
    title: string;
    subtitle: string;
    filters: {
      all: string;
      inProgress: string;
      shipped: string;
      delivered: string;
      cancelled: string;
    };
    status: {
      delivered: string;
      processing: string;
      shipped: string;
      cancelled: string;
      cancelledByAdmin: string;
      cancelledByUser: string;
    };
    card: {
      orderNumber: string;
      date: string;
      productsCount: string;
      totalAmount: string;
      currency: string;
      orderDetails: string;
      trackShipment: string;
      returnShipment: string;
      cancelOrder: string;
    };
    empty: {
      title: string;
      description: string;
      button: string;
    };
    cancelDialog: {
      title: string;
      reasonLabel: string;
      detailsLabel: string;
      placeholder: string;
      customReasonPlaceholder: string;
      submit: string;
      cancel: string;
      success: string;
      error: string;
    };
    returnDialog: {
      title: string;
      reasonLabel: string;
      detailsLabel: string;
      placeholder: string;
      customReasonPlaceholder: string;
      submit: string;
      cancel: string;
      success: string;
      error: string;
    };
    details: {
      title: string;
      subtitle: string;
      enterOrderCode: string;
      productList: string;
      orderSummary: string;
      total: string;
      products: string;
      shippingCost: string;
      discountAmount: string;
      finalTotal: string;
      finalTotalAfterDiscount: string;
      color: string;
      type: string;
      showCount: string;
      of: string;
      product: string;
    };
    tracking: {
      ordered: string;
      processing: string;
      shipped: string;
      onTheWay: string;
      delivered: string;
      refused: string;
    };
    returns: {
      title: string;
      subtitle: string;
      totalReturns: string;
      refunded: string;
      underReview: string;
      rejected: string;
      returnDate: string;
      returnReason: string;
      refundAmount: string;
      orderNumber: string;
    };
  };
  notifications: {
    title: string;
    subtitle: string;
    filters: {
      all: string;
      read: string;
      new: string;
      unread: string;
    };
    selectAll: string;
    notificationsCount: string;
    deleteAll: string;
    markAllRead: string;
    readAll: string;
    today: string;
    yesterday: string;
    empty: {
      title: string;
      description: string;
    };
  };
  wishlist: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
    continueShopping: string;
    selectAll: string;
    deleteAll: string;
    deleteAllConfirm: string;
    deleteAllButton: string;
    cancelButton: string;
    successClear: string;
    errorClear: string;
  };
};
