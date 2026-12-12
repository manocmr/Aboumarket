// =========================================================
// Textes du site en français et en arabe.
// Pour changer un texte : modifie-le ici, dans les deux langues.
// {nom} est remplacé automatiquement (nom de boutique, montant, etc.).
// =========================================================
(function () {
  const plurielFr = (un, plusieurs) => v => (Number(v.n) === 1 ? un : plusieurs).replace('{n}', v.n);
  const plurielAr = (un, deux, quelques, beaucoup) => v => {
    const n = Number(v.n);
    return (n === 1 ? un : n === 2 ? deux : n >= 3 && n <= 10 ? quelques : beaucoup).replace('{n}', v.n);
  };

  const DICT = {
    fr: {
      otherLang: 'العربية', switchLang: 'Changer de langue : arabe',
      // ---------- Boutique ----------
      docTitle: '{shop} · Boutique en ligne',
      announce: 'Livraison à domicile · Paiement Bankily ou à la livraison', navHome: 'Accueil', navContact: 'Contactez-nous',
      demo: "Mode démo : produits d'exemple, aucune commande n'est enregistrée.",
      cart: 'Panier', openCart: 'Ouvrir le panier',
      hello: 'Bienvenue chez {shop}',
      heroTitle: 'Nos meilleurs articles, livrés chez vous',
      heroText: 'Commandez en quelques clics. Nous confirmons chaque commande sur WhatsApp.',
      seeProducts: 'Découvrir les produits',
      trustDelivery: 'Livraison', trustDeliverySub: 'à votre adresse',
      trustPay: 'Paiement', trustPaySub: 'Bankily ou à la livraison', trustPaySubBankily: 'par Bankily',
      trustConfirm: 'Confirmation', trustConfirmSub: 'sur WhatsApp',
      ourProducts: 'Nos produits',
      all: 'Tout voir',
      addToCart: 'Ajouter au panier', added: 'Ajouté !', addedToast: 'Ajouté au panier',
      inCart: 'dans le panier',
      noProducts: 'Aucun produit pour le moment. Revenez bientôt !',
      loadError: 'Impossible de charger les produits. Vérifiez votre connexion internet.',
      retry: 'Réessayer',
      seeCart: 'Voir mon panier',
      items: plurielFr('{n} article', '{n} articles'),
      close: 'Fermer',
      stepCart: 'Panier', stepInfo: 'Vos infos', stepPay: 'Paiement',
      myCart: 'Mon panier',
      emptyTitle: 'Votre panier est vide', emptyText: 'Ajoutez des articles pour commencer.',
      continueShopping: 'Continuer mes achats',
      remove: 'Retirer', less: 'Moins', more: 'Plus',
      total: 'Total',
      order: 'Commander',
      yourInfo: 'Vos informations',
      name: 'Votre nom', phone: 'Téléphone (WhatsApp)', phonePh: 'Ex. 36 00 00 00',
      address: 'Adresse de livraison', addressPh: 'Quartier, rue, point de repère…',
      howPay: 'Comment voulez-vous payer ?',
      payBankilyTitle: 'Bankily', payBankilyText: "Payez maintenant depuis l'application, puis envoyez-nous la capture.",
      payCodTitle: 'Paiement à la livraison', payCodText: 'Payez en espèces quand vous recevez votre commande.',
      missing: 'Merci de remplir votre nom, votre téléphone et votre adresse.',
      orderFailed: "La commande n'a pas pu être enregistrée. Vérifiez votre panier et réessayez.",
      confirmOrder: 'Valider la commande', sending: 'Envoi…', back: 'Retour',
      titleBankily: 'Dernière étape', titleCod: 'Commande enregistrée !',
      thanks: 'Merci {name} !', thanksText: 'Votre commande est bien enregistrée.',
      reference: 'Référence', toPay: 'Montant à payer',
      step1Title: 'Payez avec Bankily', step1Text: "Ouvrez l'application Bankily et envoyez le montant à ce numéro :",
      step1Ref: 'En motif, écrivez : {ref}',
      step2Title: 'Envoyez la capture sur WhatsApp', step2Text: "Le message est déjà prêt : ajoutez la capture d'écran du paiement, puis envoyez.",
      step3Title: "On s'occupe du reste", step3Text: 'Nous vérifions le paiement et préparons votre livraison.',
      codStep1Title: 'Confirmez sur WhatsApp', codStep1Text: 'Envoyez-nous le message déjà prêt pour que nous préparions votre commande.',
      codStep2Title: 'Préparez le montant', codStep2Text: 'Vous paierez {total} en espèces à la livraison.',
      copy: 'Copier', copied: 'Copié !',
      sendWhatsapp: 'Envoyer sur WhatsApp', finish: 'Terminer',
      waHello: 'Bonjour, voici ma commande {ref}.', waName: 'Nom', waPhone: 'Téléphone', waAddress: 'Adresse',
      waTotal: 'Total', waPayment: 'Paiement', waBankily: 'Bankily (je joins la capture du paiement)', waCod: 'à la livraison',
      footerQ: 'Une question ? Écrivez-nous sur', footerPay: 'Paiement Bankily ou à la livraison',
      // stock
      soldOut: 'Épuisé', inStock: 'En stock',
      lowStock: plurielFr("Plus qu'un seul en stock !", 'Plus que {n} en stock'),
      maxStock: 'Stock maximum atteint pour cet article',
      allInCart: 'Tout le stock est déjà dans votre panier',
      nInCart: '{n} dans votre panier', qty: 'Quantité',
      stockChanged: "Un article vient d'être acheté par un autre client : il n'en reste plus assez. Votre panier a été ajusté, vérifiez-le puis commandez.",
      // avis
      seeDetailsReviews: 'Détails et avis ›',
      reviews: 'Avis clients', reviewsN: plurielFr('{n} avis', '{n} avis'), ratingAria: 'Note : {n} sur 5',
      noReviews: 'Aucun avis pour le moment. Soyez le premier à donner le vôtre !',
      reviewsLoadError: 'Impossible de charger les avis.',
      writeReview: 'Donner mon avis', yourRating: 'Votre note',
      star1: 'Très décevant', star2: 'Décevant', star3: 'Correct', star4: 'Bien', star5: 'Excellent',
      yourName: 'Votre prénom', yourComment: 'Votre commentaire (facultatif)', commentPh: 'Qualité, taille, livraison…',
      publish: 'Publier mon avis', publishing: 'Publication…',
      pickRating: 'Choisissez une note de 1 à 5 étoiles.', nameNeeded: 'Indiquez votre prénom.',
      reviewThanks: 'Merci ! Votre avis est publié.', reviewFailed: "L'avis n'a pas pu être publié. Réessayez dans quelques minutes.",
      alreadyReviewed: 'Merci, vous avez donné votre avis sur ce produit.',
      sellerReply: 'Réponse du vendeur',

      // ---------- Espace vendeur ----------
      adminTitle: 'Espace vendeur', adminDoc: 'Espace vendeur · {shop}',
      notConfigured: "Supabase n'est pas encore configuré. Renseignez SUPABASE_URL et SUPABASE_ANON_KEY dans config.js.",
      loginText: 'Connectez-vous pour gérer votre boutique.',
      email: 'Email', password: 'Mot de passe', login: 'Se connecter', loggingIn: 'Connexion…',
      loginError: 'Email ou mot de passe incorrect.', noAccess: "Ce compte n'a pas accès à l'espace vendeur.",
      tabOrders: 'Commandes', tabProducts: 'Produits', logout: 'Déconnexion', viewShop: 'Voir la boutique',
      statOrders: 'Commandes', statTodo: 'À traiter', statSales: 'Ventes confirmées',
      allOrders: 'Toutes', refresh: 'Actualiser', refreshed: 'Liste actualisée',
      noOrders: 'Aucune commande ici pour le moment.',
      s_nouvelle: 'Nouvelle', s_payée: 'Payée', s_expédiée: 'Expédiée', s_livrée: 'Livrée', s_annulée: 'Annulée',
      cod: 'Paiement à la livraison', bankily: 'Bankily',
      status: 'Statut', nextStatus: 'Marquer « {s} »', whatsapp: 'WhatsApp', del: 'Supprimer',
      confirmDelOrder: 'Supprimer définitivement cette commande ?',
      statusUpdated: 'Statut mis à jour', orderDeleted: 'Commande supprimée', error: 'Erreur, réessayez',
      addProduct: 'Ajouter un produit', editProduct: 'Modifier le produit',
      pName: 'Nom du produit', pPrice: 'Prix ({cur})', pCategory: 'Catégorie', pCategoryPh: 'Vêtements, Accessoires…',
      pPhoto: 'Photo', choosePhoto: 'Choisir une photo', changePhoto: 'Changer la photo', photoHint: 'Une photo nette et bien éclairée fait vendre.',
      pDesc: 'Description', pDescPh: 'Matière, tailles, couleurs…', pVisible: 'Visible dans la boutique',
      addBtn: 'Ajouter le produit', save: 'Enregistrer', saving: 'Enregistrement…', cancel: 'Annuler',
      hiddenPill: 'Masqué', edit: 'Modifier',
      myProducts: 'Mes produits ({n})',
      noProductsAdmin: 'Aucun produit pour le moment. Ajoutez le premier ci-dessus.',
      badImage: 'Image illisible.', required: 'Nom et prix requis.', errPrefix: 'Erreur : ',
      productSaved: 'Produit enregistré', productDeleted: 'Produit supprimé',
      confirmDelProduct: 'Supprimer « {name} » ? Les anciennes commandes sont conservées.',
      // stock (vendeur)
      pStock: 'Quantité en stock', pStockPh: 'Illimité',
      pStockHint: 'Laissez vide si vous ne comptez pas le stock. À 0, le produit affiche « Épuisé ». Le stock baisse tout seul à chaque commande et remonte si vous annulez la commande.',
      stockN: 'Stock : {n}', stockUnlimited: 'Stock illimité', stockUpdated: 'Stock mis à jour',
      alertSoldOut: plurielFr('{n} produit épuisé', '{n} produits épuisés'),
      alertLow: plurielFr('{n} bientôt épuisé', '{n} bientôt épuisés'),
      restockHint: 'Pensez à réapprovisionner : les clients voient « Épuisé ».',
      // avis (vendeur)
      tabReviews: 'Avis', noReviewsAdmin: 'Aucun avis pour le moment.',
      reply: 'Répondre', editReply: 'Modifier la réponse', replyPh: 'Votre réponse, visible par tous les clients…',
      sendReply: 'Publier la réponse', replySaved: 'Réponse publiée', yourReply: 'Votre réponse',
      confirmDelReview: 'Supprimer cet avis ?', reviewDeleted: 'Avis supprimé',
      avgRating: 'Note moyenne', reviewsCount: 'Avis reçus', unknownProduct: 'Produit supprimé'
    },

    ar: {
      otherLang: 'Français', switchLang: 'تغيير اللغة: الفرنسية',
      // ---------- المتجر ----------
      docTitle: '{shop} · متجر إلكتروني',
      announce: 'توصيل إلى المنزل · الدفع عبر بنكيلي أو عند الاستلام', navHome: 'الرئيسية', navContact: 'اتصلوا بنا',
      demo: 'وضع تجريبي: منتجات للعرض فقط، ولن يتم تسجيل أي طلب.',
      cart: 'السلة', openCart: 'فتح السلة',
      hello: 'مرحبًا بكم في {shop}',
      heroTitle: 'منتجاتكم المفضلة تصلكم إلى باب البيت',
      heroText: 'اطلبوا بنقرات قليلة، وسنؤكد كل طلب عبر واتساب.',
      seeProducts: 'تصفح المنتجات',
      trustDelivery: 'التوصيل', trustDeliverySub: 'إلى عنوانكم',
      trustPay: 'الدفع', trustPaySub: 'بنكيلي أو عند الاستلام', trustPaySubBankily: 'عبر بنكيلي',
      trustConfirm: 'التأكيد', trustConfirmSub: 'عبر واتساب',
      ourProducts: 'منتجاتنا',
      all: 'الكل',
      addToCart: 'أضف إلى السلة', added: 'تمت الإضافة!', addedToast: 'تمت الإضافة إلى السلة',
      inCart: 'في السلة',
      noProducts: 'لا توجد منتجات حاليًا. عودوا قريبًا!',
      loadError: 'تعذر تحميل المنتجات. تحققوا من اتصال الإنترنت.',
      retry: 'إعادة المحاولة',
      seeCart: 'عرض السلة',
      items: plurielAr('منتج واحد', 'منتجان', '{n} منتجات', '{n} منتجًا'),
      close: 'إغلاق',
      stepCart: 'السلة', stepInfo: 'معلوماتكم', stepPay: 'الدفع',
      myCart: 'سلتي',
      emptyTitle: 'سلتكم فارغة', emptyText: 'أضيفوا منتجات للبدء.',
      continueShopping: 'متابعة التسوق',
      remove: 'حذف', less: 'إنقاص', more: 'زيادة',
      total: 'المجموع',
      order: 'اطلب الآن',
      yourInfo: 'معلوماتكم',
      name: 'الاسم الكامل', phone: 'رقم الهاتف (واتساب)', phonePh: 'مثال: 36 00 00 00',
      address: 'عنوان التوصيل', addressPh: 'الحي، الشارع، علامة مميزة…',
      howPay: 'كيف تريدون الدفع؟',
      payBankilyTitle: 'بنكيلي', payBankilyText: 'ادفعوا الآن عبر التطبيق، ثم أرسلوا لنا لقطة الشاشة.',
      payCodTitle: 'الدفع عند الاستلام', payCodText: 'ادفعوا نقدًا عند استلام طلبكم.',
      missing: 'يرجى إدخال الاسم ورقم الهاتف والعنوان.',
      orderFailed: 'تعذر تسجيل الطلب. تحققوا من السلة وأعيدوا المحاولة.',
      confirmOrder: 'تأكيد الطلب', sending: 'جارٍ الإرسال…', back: 'رجوع',
      titleBankily: 'الخطوة الأخيرة', titleCod: 'تم تسجيل طلبكم!',
      thanks: 'شكرًا {name}!', thanksText: 'تم تسجيل طلبكم بنجاح.',
      reference: 'رقم الطلب', toPay: 'المبلغ المطلوب',
      step1Title: 'ادفعوا عبر بنكيلي', step1Text: 'افتحوا تطبيق بنكيلي وأرسلوا المبلغ إلى هذا الرقم:',
      step1Ref: 'في خانة السبب اكتبوا: {ref}',
      step2Title: 'أرسلوا لقطة الشاشة عبر واتساب', step2Text: 'الرسالة جاهزة: أضيفوا لقطة شاشة الدفع ثم أرسلوها.',
      step3Title: 'ونحن نتكفل بالباقي', step3Text: 'نتحقق من الدفع ونجهز طلبكم للتوصيل.',
      codStep1Title: 'أكدوا عبر واتساب', codStep1Text: 'أرسلوا لنا الرسالة الجاهزة لنبدأ تجهيز طلبكم.',
      codStep2Title: 'جهزوا المبلغ', codStep2Text: 'ستدفعون {total} نقدًا عند التوصيل.',
      copy: 'نسخ', copied: 'تم النسخ!',
      sendWhatsapp: 'إرسال عبر واتساب', finish: 'إنهاء',
      waHello: 'السلام عليكم، هذا طلبي {ref}.', waName: 'الاسم', waPhone: 'الهاتف', waAddress: 'العنوان',
      waTotal: 'المجموع', waPayment: 'الدفع', waBankily: 'بنكيلي (أرفق لقطة شاشة الدفع)', waCod: 'عند الاستلام',
      footerQ: 'عندكم سؤال؟ راسلونا عبر', footerPay: 'الدفع عبر بنكيلي أو عند الاستلام',
      // المخزون
      soldOut: 'نفدت الكمية', inStock: 'متوفر',
      lowStock: plurielAr('بقيت قطعة واحدة فقط!', 'بقيت قطعتان فقط', 'بقيت {n} قطع فقط', 'بقيت {n} قطعة فقط'),
      maxStock: 'وصلتم إلى الكمية المتوفرة من هذا المنتج',
      allInCart: 'كل الكمية المتوفرة موجودة في سلتكم',
      nInCart: '{n} في سلتكم', qty: 'الكمية',
      stockChanged: 'اشترى زبون آخر هذا المنتج للتو ولم تعد الكمية كافية. تم تعديل سلتكم، راجعوها ثم أكدوا الطلب.',
      // الآراء
      seeDetailsReviews: 'التفاصيل والآراء ‹',
      reviews: 'آراء الزبائن', reviewsN: plurielAr('رأي واحد', 'رأيان', '{n} آراء', '{n} رأيًا'), ratingAria: 'التقييم: {n} من 5',
      noReviews: 'لا توجد آراء بعد. كونوا أول من يقيّم هذا المنتج!',
      reviewsLoadError: 'تعذر تحميل الآراء.',
      writeReview: 'أضف رأيك', yourRating: 'تقييمكم',
      star1: 'مخيب جدًا', star2: 'مخيب', star3: 'مقبول', star4: 'جيد', star5: 'ممتاز',
      yourName: 'الاسم', yourComment: 'تعليقكم (اختياري)', commentPh: 'الجودة، المقاس، التوصيل…',
      publish: 'نشر رأيي', publishing: 'جارٍ النشر…',
      pickRating: 'اختاروا تقييمًا من 1 إلى 5 نجوم.', nameNeeded: 'أدخلوا اسمكم.',
      reviewThanks: 'شكرًا! تم نشر رأيكم.', reviewFailed: 'تعذر نشر الرأي. أعيدوا المحاولة بعد دقائق.',
      alreadyReviewed: 'شكرًا، لقد قيّمتم هذا المنتج.',
      sellerReply: 'رد البائع',

      // ---------- لوحة البائع ----------
      adminTitle: 'لوحة البائع', adminDoc: 'لوحة البائع · {shop}',
      notConfigured: 'لم يتم إعداد Supabase بعد. أدخلوا SUPABASE_URL و SUPABASE_ANON_KEY في الملف config.js.',
      loginText: 'سجلوا الدخول لإدارة متجركم.',
      email: 'البريد الإلكتروني', password: 'كلمة المرور', login: 'دخول', loggingIn: 'جارٍ الدخول…',
      loginError: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', noAccess: 'هذا الحساب لا يملك صلاحية الدخول إلى لوحة البائع.',
      tabOrders: 'الطلبات', tabProducts: 'المنتجات', logout: 'خروج', viewShop: 'عرض المتجر',
      statOrders: 'الطلبات', statTodo: 'بانتظار المعالجة', statSales: 'المبيعات المؤكدة',
      allOrders: 'الكل', refresh: 'تحديث', refreshed: 'تم تحديث القائمة',
      noOrders: 'لا توجد طلبات هنا حاليًا.',
      s_nouvelle: 'جديدة', s_payée: 'مدفوعة', s_expédiée: 'تم الشحن', s_livrée: 'تم التسليم', s_annulée: 'ملغاة',
      cod: 'الدفع عند الاستلام', bankily: 'بنكيلي',
      status: 'الحالة', nextStatus: 'تحويل إلى «{s}»', whatsapp: 'واتساب', del: 'حذف',
      confirmDelOrder: 'حذف هذا الطلب نهائيًا؟',
      statusUpdated: 'تم تحديث الحالة', orderDeleted: 'تم حذف الطلب', error: 'حدث خطأ، أعيدوا المحاولة',
      addProduct: 'إضافة منتج', editProduct: 'تعديل المنتج',
      pName: 'اسم المنتج', pPrice: 'السعر ({cur})', pCategory: 'الفئة', pCategoryPh: 'ملابس، إكسسوارات…',
      pPhoto: 'الصورة', choosePhoto: 'اختيار صورة', changePhoto: 'تغيير الصورة', photoHint: 'الصورة الواضحة والمضيئة تساعد على البيع.',
      pDesc: 'الوصف', pDescPh: 'الخامة، المقاسات، الألوان…', pVisible: 'ظاهر في المتجر',
      addBtn: 'إضافة المنتج', save: 'حفظ', saving: 'جارٍ الحفظ…', cancel: 'إلغاء',
      hiddenPill: 'مخفي', edit: 'تعديل',
      myProducts: 'منتجاتي ({n})',
      noProductsAdmin: 'لا توجد منتجات حاليًا. أضيفوا أول منتج في الأعلى.',
      badImage: 'تعذر قراءة الصورة.', required: 'الاسم والسعر مطلوبان.', errPrefix: 'خطأ: ',
      productSaved: 'تم حفظ المنتج', productDeleted: 'تم حذف المنتج',
      confirmDelProduct: 'حذف «{name}»؟ ستبقى الطلبات القديمة محفوظة.',
      // المخزون (البائع)
      pStock: 'الكمية المتوفرة', pStockPh: 'غير محدودة',
      pStockHint: 'اتركوا الخانة فارغة إذا كنتم لا تحسبون المخزون. عند 0 يظهر المنتج «نفدت الكمية». تنقص الكمية تلقائيًا مع كل طلب وتعود إذا ألغيتم الطلب.',
      stockN: 'المخزون: {n}', stockUnlimited: 'مخزون غير محدود', stockUpdated: 'تم تحديث المخزون',
      alertSoldOut: plurielAr('منتج واحد نفد', 'منتجان نفدا', '{n} منتجات نفدت', '{n} منتجًا نفد'),
      alertLow: plurielAr('منتج واحد على وشك النفاد', 'منتجان على وشك النفاد', '{n} منتجات على وشك النفاد', '{n} منتجًا على وشك النفاد'),
      restockHint: 'فكروا في تجديد المخزون: الزبائن يرون «نفدت الكمية».',
      // الآراء (البائع)
      tabReviews: 'الآراء', noReviewsAdmin: 'لا توجد آراء حاليًا.',
      reply: 'رد', editReply: 'تعديل الرد', replyPh: 'ردكم، يظهر لكل الزبائن…',
      sendReply: 'نشر الرد', replySaved: 'تم نشر الرد', yourReply: 'ردكم',
      confirmDelReview: 'حذف هذا الرأي؟', reviewDeleted: 'تم حذف الرأي',
      avgRating: 'متوسط التقييم', reviewsCount: 'الآراء', unknownProduct: 'منتج محذوف'
    }
  };

  let lang = 'fr';
  try { const s = localStorage.getItem('lang'); if (s === 'fr' || s === 'ar') lang = s; } catch (e) {}

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  apply();

  window.I18N = {
    get lang() { return lang; },
    get other() { return lang === 'ar' ? 'fr' : 'ar'; },
    // Renvoie du TEXTE brut : l'échapper avec esc() avant de le mettre dans du HTML.
    t(key, vars) {
      let s = DICT[lang][key];
      if (s === undefined) s = DICT.fr[key];
      if (s === undefined) return key;
      if (typeof s === 'function') s = s(vars || {});
      else if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? ''));
      // français : espace insécable avant : ! ? (évite un « : » seul en début de ligne)
      return lang === 'fr' ? s.replace(/ ([:!?])/g, ' $1') : s;
    },
    toggle() {
      lang = this.other;
      try { localStorage.setItem('lang', lang); } catch (e) {}
      apply();
    }
  };
})();
