if (window.tailwind) {
      window.tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              sans: ['Cairo', 'Tajawal', 'sans-serif'],
              brand: ['Montserrat', 'sans-serif'],
            },
            colors: {
              espresso: {
                dark: '#1a120b',
                card: '#241910',
                elevated: '#2f2115',
                border: '#44301f',
              },
              goldjo: {
                main: '#d4af37',
                bright: '#f0cf65',
                cream: '#fdf6e3',
              }
            }
          }
        }
      };
    }

// =========================================================================
// NEXT SCRIPT BLOCK
// =========================================================================

// -------------------------------------------------------------------------
    // 1. COMPLETE JO STORY CAFE MENU
    // -------------------------------------------------------------------------
    const MENU_CATEGORIES = [
      {
        id: 'hot-coffee', name: 'قهوة ساخنة', icon: '☕',
        items: [
          { name: 'قهوة تركي', price: '40S-55D' }, { name: 'كورتادو', price: '80' },
          { name: 'قهوة فرنساوي', price: '60' }, { name: 'قهوة بندق', price: '60' },
          { name: 'نيسكافيه بلاك', price: '60' }, { name: 'نيسكافيه حليب', price: '75' },
          { name: 'كافيه لاتيه', price: '80' }, { name: 'سبانش لاتيه', price: '99' },
          { name: 'موكا', price: '99' }, { name: 'ميكاتو', price: '65s-85D' },
          { name: 'كابتشينو', price: '90' }, { name: 'فلات وايت', price: '90' },
          { name: 'امريكان كوفي', price: '88' }, { name: 'اسبريسو سنجل', price: '50' },
          { name: 'اسبريسو دبل', price: '70' }, { name: 'براد قهوة عربي', price: '145' }
        ]
      },
      {
        id: 'iced-coffee', name: 'قهوة باردة وفرابيه', icon: '🧊',
        items: [
          { name: 'ايس لاتيه', price: '100' }, { name: 'ايس امريكا كوفي', price: '88' },
          { name: 'ايس موكا', price: '105' }, { name: 'ايس كابتشينو', price: '95' },
          { name: 'ايس سبانش لاتيه', price: '125' }, { name: 'فرابتشينو', price: '95' },
          { name: 'فرابتشينو فلفر', price: '105' }, { name: 'فرابيه فانيليا', price: '130' },
          { name: 'فرابيه شيكولاته', price: '130' }, { name: 'فرابيه بندق', price: '130' }
        ]
      },
      {
        id: 'fresh-juices', name: 'عصائر فريش', icon: '🍹',
        items: [
          { name: 'مانجو', price: '90' }, { name: 'جوافة', price: '90' },
          { name: 'فراولة', price: '90' }, { name: 'كيوي', price: '100' },
          { name: 'اناناس', price: '105' }, { name: 'فراولة حليب', price: '105' },
          { name: 'بطيخ', price: '90' }, { name: 'رمان', price: '90' },
          { name: 'عناب', price: '65' }, { name: 'برتقال', price: '90' },
          { name: 'ليمون', price: '80' }, { name: 'ليمون نعناع', price: '85' },
          { name: 'بلح حليب', price: '100' }, { name: 'موز حليب', price: '105' },
          { name: 'جوافه حليب', price: '105' }, { name: 'افوكادو', price: '130' },
          { name: 'افوكادو اسبيرسو', price: '150' }, { name: 'افوكادو مكسرات', price: '150' }
        ]
      },
      {
        id: 'smoothies', name: 'سموزي', icon: '🥤',
        items: [
          { name: 'سموزي مانجو', price: '90' }, { name: 'سموزي فراولة', price: '90' },
          { name: 'سموزي روز بيري', price: '90' }, { name: 'سموزي بطيخ', price: '90' },
          { name: 'سموزي بلو بيري', price: '90' }, { name: 'سموزي مكس بيري', price: '90' },
          { name: 'سموزي ليمون', price: '80' }, { name: 'سموزي ليمون نعناع', price: '85' },
          { name: 'سموزي اناناس', price: '90' }, { name: 'سموزي باشون', price: '95' }
        ]
      },
      {
        id: 'tea-hot', name: 'شاي ومشروبات ساخنة', icon: '🍵',
        items: [
          { name: 'شاي كلاسيك', price: '30' }, { name: 'شاي اخضر', price: '35' },
          { name: 'شاي كرك', price: '50' }, { name: 'شاي بحليب', price: '55' },
          { name: 'شاي فليفر', price: '38' }, { name: 'ينسون', price: '35' },
          { name: 'نعناع', price: '35' }, { name: 'كركديه', price: '35' },
          { name: 'هوت سيدر', price: '65' }, { name: 'فيتامين سي', price: '65' },
          { name: 'سحلب سادة', price: '70' }, { name: 'سحلب نكهات', price: '80' },
          { name: 'سحلب فواكه', price: '95' }, { name: 'كوكتيل اعشاب', price: '49' },
          { name: 'براد شاي', price: '65' }
        ]
      },
      {
        id: 'soft-drinks', name: 'مشروبات غازية ومياه', icon: '🥫',
        items: [
          { name: 'بيبسي', price: '40' }, { name: 'سفن اب', price: '40' },
          { name: 'ميرندا', price: '40' }, { name: 'ديو', price: '45' },
          { name: 'شويبس', price: '50' }, { name: 'فيروز', price: '50' },
          { name: 'بيريل', price: '50' }, { name: 'ريدبول', price: '95' },
          { name: 'تويست', price: '40' }, { name: 'مياه ص', price: '15' }
        ]
      },
      {
        id: 'milkshakes', name: 'ميلك شيك', icon: '🥛',
        items: [
          { name: 'ميلك شيك مانجو', price: '99' }, { name: 'ميلك شيك فراولة', price: '99' },
          { name: 'ميلك شيك فانيليا', price: '95' }, { name: 'ميلك شيك كراميل', price: '95' },
          { name: 'ميلك شيك شوكليت', price: '99' }, { name: 'ميلك شيك بلو بيري', price: '99' },
          { name: 'ميلك شيك ميكس', price: '99' }, { name: 'ميلك شيك سنيكرز', price: '144' },
          { name: 'ميلك شيك لوتس', price: '144' }, { name: 'ميلك شيك كيت كات', price: '144' },
          { name: 'ميلك شيك روز بيري', price: '99' }, { name: 'ميلك شيك فستق', price: '144' },
          { name: 'ميلك شيك بندق', price: '99' }, { name: 'ميلك شيك اوريو', price: '100' },
          { name: 'ميلك شيك باشون', price: '99' }
        ]
      },
      {
        id: 'yogurt', name: 'زبادي', icon: '🥣',
        items: [
          { name: 'زبادي سادة', price: '65' }, { name: 'زبادي عسل', price: '75' },
          { name: 'زبادي فراولة', price: '90' }, { name: 'زبادي مانجو', price: '90' },
          { name: 'زبادي فواكه', price: '99' }, { name: 'زبادي ميكس بيري', price: '99' },
          { name: 'زبادي روز بيري', price: '99' }
        ]
      },
      {
        id: 'cocktails', name: 'كوكتيلات وموهيتو', icon: '🍸',
        items: [
          { name: 'فلوريدا', price: '100' }, { name: 'بينا كولادا', price: '110' },
          { name: 'كيوي كابانا', price: '100' }, { name: 'افوتشيك', price: '139' },
          { name: 'تروبيكانا', price: '105' }, { name: 'الكتريك', price: '90' },
          { name: 'جوافة نعناع', price: '80' }, { name: 'اليسكا', price: '100' },
          { name: 'تانجو', price: '105' }, { name: 'هاف اند هاف', price: '99' },
          { name: 'ايس بانانا بلو', price: '105' }, { name: 'مانجو بلو', price: '105' },
          { name: 'سكوتش مينت', price: '90' }, { name: 'صن شاين', price: '90' },
          { name: 'صن رايز', price: '90' }, { name: 'صن سيت', price: '90' },
          { name: 'بلو باشون', price: '99' }, { name: 'موهيتو', price: '95' },
          { name: 'موهيتو فليفر', price: '110' }, { name: 'بلو سكاي', price: '90' },
          { name: 'كيب كورد', price: '100' }, { name: 'باور', price: '149' },
          { name: 'موهيتو جو', price: '135' }
        ]
      },
      {
        id: 'matcha', name: 'ماتشا', icon: '🍃',
        items: [
          { name: 'ماتشا لاتيه', price: '130' }, { name: 'تشيك ماتشا', price: '135' },
          { name: 'سبانش ماتشا', price: '145' }, { name: 'فرابتشينو ماتشا', price: '149' }
        ]
      },
      {
        id: 'desserts', name: 'حلويات وآيس كريم', icon: '🍰',
        items: [
          { name: 'بولة ايس', price: '35' }, { name: '3 بولة ايس', price: '75' },
          { name: 'مادنس اوريو', price: '115' }, { name: 'مادنس كيك', price: '125' },
          { name: 'فتة اوريو', price: '105' }, { name: 'فروت سلاط', price: '105' },
          { name: 'فروت سلاط ايس', price: '120' }, { name: 'كوب جاك', price: '105' },
          { name: 'وافل نوتيلا', price: '95' }, { name: 'وافل اوريو', price: '110' },
          { name: 'وافل بستاشيو', price: '125' }, { name: 'وافل لوتس', price: '125' },
          { name: 'وافل كراميل ايس', price: '130' }, { name: 'وافل فواكه', price: '125' },
          { name: 'بان كيك بيستاشيو', price: '115' }, { name: 'بان كيك نوتيلا', price: '95' },
          { name: 'بان كيك لوتس', price: '120' }, { name: 'بان كيك فواكه', price: '125' },
          { name: 'ام علي سادة', price: '85' }, { name: 'ام علي مكسرات', price: '99' },
          { name: 'ام علي فواكه', price: '120' }, { name: 'فرنش توست', price: '99' },
          { name: 'فوتوشيني سويت', price: '120' }, { name: 'تشيز كيك', price: '110' },
          { name: 'تشيز كيك لوتس', price: '115' }, { name: 'سينابون', price: '99' },
          { name: 'تيراميسو', price: '125' }, { name: 'مولتن كيك', price: '115' },
          { name: 'مولتن كيك ايس', price: '130' }, { name: 'شوكليت كيك', price: '115' },
          { name: 'شوكليت نوتيلا', price: '115' }, { name: 'ريد فيلفت', price: '115' },
          { name: 'تشيز بيستاشيو', price: '130' }
        ]
      },
      {
        id: 'shisha-extras', name: 'شيشة وإضافات', icon: '✨',
        items: [
          { name: 'شيشة معسل', price: '40' }, { name: 'اسكندراني', price: '70' },
          { name: 'فواكه', price: '120' }, { name: 'لي طبي', price: '15' },
          { name: 'فليفر', price: '15' }, { name: 'حليب', price: '15' },
          { name: 'مكسرات', price: '25' }, { name: 'عسل', price: '15' }
        ]
      }
    ];

    let activeMenuCategory = 'all';

    function renderMenuCategoryPills() {
      const container = document.getElementById('menu-category-pills');
      if (!container) return;
      const pills = [{ id: 'all', name: 'الكل', icon: '📋' }, ...MENU_CATEGORIES];
      container.innerHTML = pills.map(cat => `
        <button onclick="selectMenuCategory('${cat.id}')"
          class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
            activeMenuCategory === cat.id
              ? 'bg-[#d4af37] text-[#1a120b] border-[#d4af37]'
              : 'bg-[#1a120b] text-stone-300 border-[#44301f] hover:border-[#d4af37]/60'
          }">
          ${cat.icon} ${cat.name}
        </button>
      `).join('');
    }

    function selectMenuCategory(catId) {
      activeMenuCategory = catId;
      renderMenuCategoryPills();
      renderGuestMenu();
    }

    function renderGuestMenu() {
      const container = document.getElementById('menu-items-container');
      const countBadge = document.getElementById('menu-count-badge');
      if (!container) return;

      const query = (document.getElementById('menu-search-input')?.value || '').trim().toLowerCase();
      let totalShown = 0;
      const sectionsHtml = [];

      MENU_CATEGORIES.forEach(cat => {
        if (activeMenuCategory !== 'all' && cat.id !== activeMenuCategory) return;
        const matched = query
          ? cat.items.filter(it => it.name.toLowerCase().includes(query) || cat.name.toLowerCase().includes(query))
          : cat.items;
        if (matched.length === 0) return;

        totalShown += matched.length;
        sectionsHtml.push(`
          <div class="bg-[#241910] border border-[#44301f] rounded-3xl p-4 space-y-2.5 shadow">
            <h3 class="text-sm font-black text-[#d4af37] flex items-center justify-between border-b border-[#44301f] pb-2">
              <span>${cat.icon} ${cat.name}</span>
              <span class="text-[10px] text-stone-400 font-bold">${matched.length} صنف</span>
            </h3>
            <div class="divide-y divide-[#44301f]/60">
              ${matched.map(item => `
                <div onclick="openRecipe('${cat.id}', ${cat.items.indexOf(item)})" class="flex items-center justify-between py-2.5 gap-3 cursor-pointer hover:bg-[#2f2115] rounded-xl px-1 transition">
                  <span class="text-xs sm:text-sm font-bold text-[#fdf6e3]">${item.name} <span class="text-[10px] text-stone-500">ⓘ</span></span>
                  <span class="text-xs sm:text-sm font-black text-[#f0cf65] bg-[#1a120b] border border-[#d4af37]/30 px-2.5 py-1 rounded-xl shrink-0" dir="ltr">
                    ${item.price} <span class="text-[10px] font-bold text-stone-400">EGP</span>
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        `);
      });

      if (countBadge) countBadge.textContent = `${totalShown} صنف`;
      container.innerHTML = sectionsHtml.length > 0
        ? sectionsHtml.join('')
        : `<div class="bg-[#241910] border border-[#44301f] rounded-2xl p-6 text-center text-xs text-stone-400 font-bold">لا توجد أصناف مطابقة للبحث.</div>`;
    }

    // -------------------------------------------------------------------------
    // 2. LOGO, STORAGE KEYS & TWO-DEVICE ROLE SYSTEM
    // -------------------------------------------------------------------------
    const DEFAULT_LOGO_SVG = `
      <svg viewBox="0 0 120 120" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <path d="M46 34 C40 24, 52 16, 44 7 C53 12, 57 22, 51 31 Z" fill="#d4af37"/>
        <path d="M56 36 C53 28, 61 23, 57 16 C63 20, 65 27, 60 34 Z" fill="#d4af37"/>
        <path d="M42 56 Q62 63 82 47 C82 72, 65 86, 48 80 C39 77, 38 65, 42 56 Z" fill="#f0cf65"/>
        <path d="M35 45 C26 52, 34 64, 55 60 C72 56, 86 43, 86 35 C86 31, 78 32, 74 36 C80 35, 81 40, 73 46 C61 55, 39 58, 37 49 C36 46, 39 44, 43 43 C39 43, 36 44, 35 45 Z" fill="#d4af37"/>
        <path d="M84 36 C83 56, 81 74, 72 82 C65 88, 56 84, 58 76 C60 70, 67 70, 66 75 C65 78, 69 79, 72 74 C76 67, 77 52, 78 38 Z" fill="#d4af37"/>
        <path d="M84 48 C96 46, 100 62, 87 68 C82 70, 78 68, 79 64 C81 62, 84 64, 87 62 C92 59, 91 51, 83 53 Z" fill="#d4af37"/>
        <path d="M36 62 C36 84, 55 95, 74 86 C60 91, 41 82, 39 62 Z" fill="#d4af37"/>
      </svg>
    `;

    const KEYS = {
      CUSTOMERS: 'jostory_v8_customers',
      REQUESTS: 'jostory_v8_requests',
      FEEDBACK: 'jostory_v8_feedback',
      ACTIVITY: 'jostory_v8_activity',
      ACTIVE_CUST_ID: 'jostory_v8_customer_id',
      ADMIN_PIN: 'jostory_v8_admin_pin',
      OWNER_PIN: 'jostory_v8_owner_pin',
      ADMIN_UNLOCKED: 'jostory_v8_admin_unlocked',
      SESSION_ROLE: 'jostory_v8_session_role',
      DEVICE_ROLE: 'jostory_v8_device_role',
      BASE_URL: 'jostory_v8_base_url',
      CUSTOM_LOGO: 'jostory_v8_custom_logo',
      SUPABASE_CFG: 'jostory_v8_supabase_cfg',
      SOUND_ENABLED: 'jostory_v8_sound',
      DELETED: 'jostory_v8_deleted',
      RECIPES: 'jostory_v8_recipes'
    };

    let selectedLoginRole = 'cashier';

    function getActiveSessionRole() {
      try {
        const r = sessionStorage.getItem(KEYS.SESSION_ROLE);
        return (r === 'owner' || r === 'cashier') ? r : 'cashier';
      } catch (e) {
        return 'cashier';
      }
    }

    function isOwnerSession() {
      return getActiveSessionRole() === 'owner';
    }

    function getDeviceLabel() {
      return isOwnerSession() ? 'المالك' : 'الكاشير';
    }

    function getDeviceBadgeText() {
      return isOwnerSession() ? '📱 المالك (تحكم كامل)' : '🖥️ وضع الكاشير (صلاحيات محدودة)';
    }

    function selectLoginRole(role) {
      selectedLoginRole = role === 'owner' ? 'owner' : 'cashier';
      const activeCls = 'p-3 rounded-2xl border text-center transition bg-[#2f2115] border-[#d4af37] text-white';
      const inactiveCls = 'p-3 rounded-2xl border text-center transition bg-[#1a120b] border-[#44301f] text-stone-300 hover:border-[#d4af37]/60';
      const lc = document.getElementById('login-role-cashier');
      const lo = document.getElementById('login-role-owner');
      if (lc && lo) {
        lc.className = selectedLoginRole === 'cashier' ? activeCls : inactiveCls;
        lo.className = selectedLoginRole === 'owner' ? activeCls : inactiveCls;
      }
      const lbl = document.getElementById('login-pin-label');
      if (lbl) {
        lbl.textContent = selectedLoginRole === 'owner'
          ? 'رمز دخول المالك السري (Owner PIN)'
          : 'رمز دخول الكاشير (Cashier PIN)';
      }
      const inp = document.getElementById('admin-pin-input');
      if (inp) {
        inp.value = '';
        inp.focus();
      }
    }

    function applyRBACUI() {
      const owner = isOwnerSession();
      // Show/Hide all Owner-only controls (Feedback tab, Settings tab, Clear Log button)
      document.querySelectorAll('.owner-only').forEach(el => {
        el.classList.toggle('hidden', !owner);
      });
      // Adjust admin nav grid columns (3 tabs for Cashier, 5 tabs for Owner)
      const nav = document.getElementById('admin-nav-grid');
      if (nav) {
        nav.className = owner
          ? 'grid grid-cols-2 sm:grid-cols-5 gap-2 bg-[#1a120b] p-1.5 rounded-2xl border border-[#44301f]'
          : 'grid grid-cols-3 gap-2 bg-[#1a120b] p-1.5 rounded-2xl border border-[#44301f]';
      }
      // Update Header Badge
      const badge = document.getElementById('header-device-badge');
      if (badge) {
        badge.textContent = getDeviceBadgeText();
        badge.className = owner
          ? 'text-[11px] font-black px-2.5 py-0.5 rounded-full bg-emerald-400 text-[#1a120b]'
          : 'text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#d4af37] text-[#1a120b]';
      }
    }

    function enterOwnerCashierPreview() {
      if (!isOwnerSession()) return;
      try { sessionStorage.setItem(KEYS.SESSION_ROLE, 'cashier'); } catch (e) {}
      applyRBACUI();
      switchAdminTab('requests');
      renderAdminDashboard();
      showToast('تم الانتقال إلى وضع الكاشير المحدود. للعودة للمالك اضغط قفل وأدخل رمز المالك.', '🖥️');
    }

    function isCustomerRoute() {
      const params = new URLSearchParams(window.location.search);
      return params.get('mode') === 'customer';
    }

    const channel = ('BroadcastChannel' in window) ? new BroadcastChannel('jostory_v8_channel') : null;
    let lastKnownPendingCount = -1;
    let lastKnownCustomerCount = -1;
    let seenCustomerIds = null;
    let selectedFeedbackRating = 5;

    function renderLogos() {
      let custom = null;
      try { custom = localStorage.getItem(KEYS.CUSTOM_LOGO); } catch (e) {}
      document.querySelectorAll('.jo-logo-container').forEach(el => {
        el.innerHTML = custom
          ? `<img src="${custom}" alt="JO STORY CAFE" class="w-full h-full object-contain" />`
          : DEFAULT_LOGO_SVG;
      });
    }

    function handleLogoFile(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          localStorage.setItem(KEYS.CUSTOM_LOGO, ev.target.result);
          renderLogos();
          showToast('تم تحديث لوجو JO STORY CAFE.', '🖼️');
        } catch (err) {
          showToast('تعذر حفظ الصورة، اختر ملفاً أصغر.', '⚠️');
        }
      };
      reader.readAsDataURL(file);
    }

    function resetDefaultLogo() {
      try { localStorage.removeItem(KEYS.CUSTOM_LOGO); } catch (e) {}
      renderLogos();
      showToast('تمت استعادة اللوجو الافتراضي.', '☕');
    }

    // -------------------------------------------------------------------------
    // 7. ADMIN AUTH & TABS (Strict Two-PIN RBAC)
    // -------------------------------------------------------------------------
    function getStoredCashierPin() { return ''; }
    function getStoredOwnerPin() { return ''; }
    function isAdminUnlocked() {
      try { return sessionStorage.getItem(KEYS.ADMIN_UNLOCKED) === '1'; } catch (e) { return false; }
    }
    function handleAdminPinSubmit(e) { e.preventDefault(); showToast('تعذر الاتصال، اعمل تحديث للصفحة.', '⚠️'); }
    function lockAdminSession() {
      try {
        sessionStorage.removeItem(KEYS.ADMIN_UNLOCKED);
        sessionStorage.removeItem(KEYS.SESSION_ROLE);
      } catch (e) {}
      document.getElementById('admin-dashboard-shell').classList.add('hidden');
      document.getElementById('admin-pin-screen').classList.remove('hidden');
      selectLoginRole('cashier');
      showToast('تم قفل الشاشة.', '🔒');
    }
    function handleChangeOwnerPin(e) {
      e.preventDefault();
      if (!isOwnerSession()) return;
      const nextPin = (document.getElementById('new-owner-pin-input')?.value || '').trim();
      if (nextPin.length < 4) {
        showToast('يجب أن يكون رمز المالك 4 أرقام على الأقل.', '⚠️');
        return;
      }
      try { localStorage.setItem(KEYS.OWNER_PIN, nextPin); } catch (err) {}
      document.getElementById('new-owner-pin-input').value = '';
      logActivity('🔑 تغيير رمز دخول المالك السري');
      showToast('تم تحديث رمز دخول المالك السري.', '🔑');
    }
    function handleChangeCashierPin(e) {
      e.preventDefault();
      if (!isOwnerSession()) return;
      const nextPin = (document.getElementById('new-cashier-pin-input')?.value || '').trim();
      if (nextPin.length < 4) {
        showToast('يجب أن يكون رمز الكاشير 4 أرقام على الأقل.', '⚠️');
        return;
      }
      try { localStorage.setItem(KEYS.ADMIN_PIN, nextPin); } catch (err) {}
      document.getElementById('new-cashier-pin-input').value = '';
      logActivity('🔑 تغيير رمز دخول الكاشير');
      showToast('تم تحديث رمز دخول الكاشير.', '🔑');
    }
    function switchAdminTab(tabName) {
      // Strictly block Cashier from accessing Owner-only tabs
      if (!isOwnerSession() && (tabName === 'feedback' || tabName === 'database')) {
        tabName = 'requests';
      }
      ['requests', 'feedback', 'customers', 'qr', 'database'].forEach(t => {
        const panel = document.getElementById(`admin-panel-${t}`);
        const btn = document.getElementById(`admin-tab-btn-${t}`);
        const active = t === tabName;
        if (panel) panel.classList.toggle('hidden', !active);
        if (btn) {
          const ownerOnlyClass = (t === 'feedback' || t === 'database') ? 'owner-only ' : '';
          btn.className = active
            ? `${ownerOnlyClass}py-2.5 px-2.5 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 bg-[#d4af37] text-[#1a120b]`
            : `${ownerOnlyClass}py-2.5 px-2.5 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 text-stone-300 hover:text-white`;
        }
      });
      if (!isOwnerSession()) applyRBACUI();
      if (tabName === 'qr') renderQRStand();
      if (tabName === 'customers') renderCashierCustomers();
      if (tabName === 'feedback' && isOwnerSession()) renderAdminFeedback();
    }

    // -------------------------------------------------------------------------
    // 3. DATA HELPERS & CROSS-TAB SYNC
    // -------------------------------------------------------------------------
    function readJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function writeJSON(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    }

    function getCustomers() { return readJSON(KEYS.CUSTOMERS, []); }
    function saveCustomers(list) {
      writeJSON(KEYS.CUSTOMERS, list);
      broadcastUpdate();
      pushSupabaseSnapshot();
    }

    function getRequests() { return readJSON(KEYS.REQUESTS, []); }
    function saveRequests(list) {
      writeJSON(KEYS.REQUESTS, list);
      broadcastUpdate();
      pushSupabaseSnapshot();
    }

    function getFeedbacks() { return readJSON(KEYS.FEEDBACK, []); }
    function saveFeedbacks(list) {
      writeJSON(KEYS.FEEDBACK, list);
      broadcastUpdate();
      pushSupabaseSnapshot();
    }

    function getActivity() { return readJSON(KEYS.ACTIVITY, []); }


    // -------------------------------------------------------------------------
    // RECIPES: starter ingredients (editable by the owner, synced between devices)
    // -------------------------------------------------------------------------
    const BASE_RECIPES = {
      'قهوة تركي': 'بن تركي مطحون ناعم + ماء، على نار هادئة',
      'كورتادو': 'إسبريسو + قليل من اللبن الساخن',
      'قهوة فرنساوي': 'قهوة + لبن أو كريمة',
      'قهوة بندق': 'قهوة + نكهة بندق',
      'نيسكافيه بلاك': 'نسكافيه + ماء ساخن',
      'نيسكافيه حليب': 'نسكافيه + لبن ساخن',
      'كافيه لاتيه': 'إسبريسو + لبن مبخّر + طبقة رغوة خفيفة',
      'سبانش لاتيه': 'إسبريسو + لبن + لبن مكثف محلّى',
      'موكا': 'إسبريسو + شوكولاتة + لبن مبخّر',
      'ميكاتو': 'إسبريسو + لمسة رغوة لبن',
      'كابتشينو': 'إسبريسو + لبن مبخّر + رغوة كتير',
      'فلات وايت': 'إسبريسو دبل + لبن مبخّر ناعم',
      'امريكان كوفي': 'إسبريسو + ماء ساخن',
      'اسبريسو سنجل': 'شوت إسبريسو واحد',
      'اسبريسو دبل': 'شوتين إسبريسو',
      'براد قهوة عربي': 'قهوة عربية (بن + هيل) في براد',
      'ايس لاتيه': 'إسبريسو + لبن بارد + ثلج',
      'ايس امريكا كوفي': 'إسبريسو + ماء بارد + ثلج',
      'ايس موكا': 'إسبريسو + شوكولاتة + لبن بارد + ثلج',
      'ايس كابتشينو': 'إسبريسو + لبن بارد + رغوة + ثلج',
      'ايس سبانش لاتيه': 'إسبريسو + لبن + لبن مكثف محلّى + ثلج',
      'فرابتشينو': 'إسبريسو + لبن + ثلج مخفوق + كريمة',
      'فرابتشينو فلفر': 'إسبريسو + لبن + ثلج مخفوق + كريمة + نكهة',
      'شاي كرك': 'شاي + لبن + بهارات',
      'شاي بحليب': 'شاي + لبن',
      'سحلب سادة': 'سحلب + لبن ساخن',
      'ماتشا لاتيه': 'ماتشا + لبن',
      'سبانش ماتشا': 'ماتشا + لبن + لبن مكثف محلّى',
      'افوكادو': 'أفوكادو + لبن + سكر',
      'افوكادو اسبيرسو': 'أفوكادو + لبن + إسبريسو + سكر',
      'افوكادو مكسرات': 'أفوكادو + لبن + مكسرات + سكر',
      'ليمون نعناع': 'ليمون + نعناع + سكر + ثلج'
    };
    function defaultRecipeFor(name, catId) {
      if (BASE_RECIPES[name]) return BASE_RECIPES[name];
      if (catId === 'fresh-juices') {
        if (name.endsWith(' حليب')) return name.replace(' حليب', '') + ' + لبن + سكر';
        return name + ' طبيعي (فاكهة فريش) + سكر حسب الطلب';
      }
      if (catId === 'smoothies' && name.startsWith('سموزي ')) return name.replace('سموزي ', '') + ' + ثلج + سكر، مخفوق';
      if (catId === 'iced-coffee' && name.startsWith('فرابيه ')) return 'مشروب مثلّج مخفوق بنكهة ' + name.replace('فرابيه ', '') + ' + لبن + كريمة';
      if (catId === 'milkshakes' && name.startsWith('ميلك شيك ')) return 'آيس كريم + لبن + ' + name.replace('ميلك شيك ', '');
      if (catId === 'yogurt') return name === 'زبادي سادة' ? 'زبادي' : 'زبادي + ' + name.replace('زبادي ', '');
      return '';
    }
    function getRecipes() { return readJSON(KEYS.RECIPES, {}); }
    // An owner entry {t, at}: t = text, '' = hidden, null = back to the starter text
    function getRecipeText(name, catId) {
      const r = getRecipes()[name];
      if (r && r.t !== null && r.t !== undefined) return r.t;
      return defaultRecipeFor(name, catId);
    }
    function setRecipeEntry(name, text) {
      const all = getRecipes();
      all[name] = { t: text, at: Date.now() };
      writeJSON(KEYS.RECIPES, all);
      broadcastUpdate();
      pushSupabaseSnapshot();
    }

    // Customer popup
    function closeRecipeModal() {
      const m = document.getElementById('recipe-modal');
      if (m) m.remove();
    }
    function openRecipe(catId, idx) {
      const cat = MENU_CATEGORIES.find(c => c.id === catId);
      const item = cat && cat.items[idx];
      if (!item) return;
      const text = getRecipeText(item.name, catId);
      closeRecipeModal();
      const wrap = document.createElement('div');
      wrap.id = 'recipe-modal';
      wrap.className = 'fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70';
      wrap.onclick = (e) => { if (e.target === wrap) closeRecipeModal(); };
      const box = document.createElement('div');
      box.className = 'w-full max-w-sm bg-[#241910] border-2 border-[#d4af37]/60 rounded-3xl p-5 space-y-3 shadow-2xl text-right';
      const h = document.createElement('h3');
      h.className = 'text-base font-black text-[#f0cf65]';
      h.textContent = item.name;
      const price = document.createElement('div');
      price.className = 'text-xs font-bold text-stone-400';
      price.dir = 'ltr';
      price.textContent = item.price + ' EGP';
      const p = document.createElement('p');
      p.className = 'text-sm font-bold text-[#fdf6e3] leading-relaxed bg-[#1a120b] border border-[#44301f] rounded-2xl p-3';
      p.textContent = text ? ('🧾 المكونات: ' + text) : 'مكونات الصنف ده لسه ما اتضافتش.';
      const b = document.createElement('button');
      b.className = 'w-full py-2.5 rounded-2xl bg-[#d4af37] text-[#1a120b] font-black text-sm';
      b.textContent = 'تمام';
      b.onclick = closeRecipeModal;
      box.append(h, price, p, b);
      wrap.appendChild(box);
      document.body.appendChild(wrap);
    }

    // Owner editor (settings tab)
    function renderRecipeEditor() {
      const sel = document.getElementById('recipe-cat-select');
      if (!sel || sel.options.length > 0) return;
      MENU_CATEGORIES.forEach(c => {
        const o = document.createElement('option');
        o.value = c.id; o.textContent = c.icon + ' ' + c.name;
        sel.appendChild(o);
      });
      onRecipeCatChange();
    }
    function onRecipeCatChange(keepIdx) {
      const cat = MENU_CATEGORIES.find(c => c.id === document.getElementById('recipe-cat-select').value);
      const isel = document.getElementById('recipe-item-select');
      if (!cat || !isel) return;
      const prev = typeof keepIdx === 'number' ? keepIdx : 0;
      const all = getRecipes();
      isel.innerHTML = '';
      cat.items.forEach((it, i) => {
        const o = document.createElement('option');
        const edited = all[it.name] && all[it.name].t !== null && all[it.name].t !== undefined;
        o.value = String(i); o.textContent = (edited ? '✏️ ' : '') + it.name;
        isel.appendChild(o);
      });
      isel.value = String(prev);
      onRecipeItemChange();
    }
    function currentRecipeItem() {
      const cat = MENU_CATEGORIES.find(c => c.id === document.getElementById('recipe-cat-select').value);
      const i = parseInt(document.getElementById('recipe-item-select').value, 10) || 0;
      return cat ? { cat, i, item: cat.items[i] } : null;
    }
    function onRecipeItemChange() {
      const cur = currentRecipeItem();
      if (!cur || !cur.item) return;
      document.getElementById('recipe-text-input').value = getRecipeText(cur.item.name, cur.cat.id);
      const r = getRecipes()[cur.item.name];
      const edited = r && r.t !== null && r.t !== undefined;
      document.getElementById('recipe-state').textContent = edited ? (r.t === '' ? 'مخفي عن العملاء' : '✏️ وصفتك إنت') : 'مكونات مبدئية من الموقع';
    }
    function saveOwnerRecipe() {
      const cur = currentRecipeItem();
      if (!cur || !cur.item) return;
      setRecipeEntry(cur.item.name, document.getElementById('recipe-text-input').value.trim());
      onRecipeCatChange(cur.i);
      showToast('تم حفظ المكونات.', '🧾');
    }
    function removeOwnerRecipe() {
      const cur = currentRecipeItem();
      if (!cur || !cur.item) return;
      setRecipeEntry(cur.item.name, '');
      onRecipeCatChange(cur.i);
      showToast('تم إخفاء المكونات عن العملاء.', '🗑️');
    }
    function resetOwnerRecipe() {
      const cur = currentRecipeItem();
      if (!cur || !cur.item) return;
      setRecipeEntry(cur.item.name, null);
      onRecipeCatChange(cur.i);
      showToast('رجعت المكونات المبدئية.', '↩️');
    }

    // Tombstones: ids of deleted customers, so the merge never brings them back
    function getDeletedIds() { return readJSON(KEYS.DELETED, []); }
    function markCustomerDeleted(id) {
      const list = getDeletedIds();
      if (!list.includes(id)) list.push(id);
      writeJSON(KEYS.DELETED, list.slice(-500));
    }
    function mergeDeletedIds(remote) {
      const set = new Set(getDeletedIds());
      (Array.isArray(remote) ? remote : []).forEach(id => { if (id) set.add(id); });
      const arr = Array.from(set).slice(-500);
      writeJSON(KEYS.DELETED, arr);
      return new Set(arr);
    }

    /**
     * Merges two arrays by `id` (or `phone` for customers) without losing records
     * created on either the cashier device or a guest's mobile phone.
     */
    function mergeArraysById(localArr, remoteArr, keyField = 'id') {
      const map = new Map();
      (Array.isArray(remoteArr) ? remoteArr : []).forEach(item => {
        if (!item) return;
        const k = item[keyField] || item.phone || item.id;
        if (k) map.set(k, item);
      });
      (Array.isArray(localArr) ? localArr : []).forEach(item => {
        if (!item) return;
        const k = item[keyField] || item.phone || item.id;
        if (!k) return;
        const existing = map.get(k);
        if (!existing) {
          map.set(k, item);
        } else {
          const localTime = item.lastVisitAt || item.decidedAt || item.requestedAt || item.createdAt || 0;
          const remoteTime = existing.lastVisitAt || existing.decidedAt || existing.requestedAt || existing.createdAt || 0;
          const merged = localTime >= remoteTime ? { ...existing, ...item } : { ...item, ...existing };
          if (keyField === 'id' && existing.status === 'approved' && item.status === 'pending') {
            merged.status = 'approved';
          }
          map.set(k, merged);
        }
      });
      return Array.from(map.values());
    }

    /**
     * Logs an action into the live activity feed.
     * Automatically prefixes Admin actions with the active device label ([الكاشير] or [الجهاز الشخصي]).
     */
    function logActivity(text, isAdminAction = true) {
      const list = getActivity();
      const time = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
      const prefix = isAdminAction ? `[${getDeviceLabel()}] ` : '';
      list.unshift({ id: 'act_' + Date.now() + '_' + Math.random().toString(36).slice(2, 4), text: `${prefix}${text}`, time });
      writeJSON(KEYS.ACTIVITY, list.slice(0, 60));
      broadcastUpdate();
      pushSupabaseSnapshot();
      if (!isCustomerRoute()) renderActivityFeed();
    }

    function clearActivityLog() {
      writeJSON(KEYS.ACTIVITY, []);
      broadcastUpdate();
      pushSupabaseSnapshot();
      renderActivityFeed();
      showToast('تم مسح السجل.', '🧹');
    }

    function broadcastUpdate() {
      if (channel) {
        try { channel.postMessage({ type: 'SYNC' }); } catch (e) {}
      }
    }

    if (channel) channel.onmessage = () => handleExternalDataChange();
    window.addEventListener('storage', (e) => {
      if (Object.values(KEYS).includes(e.key)) handleExternalDataChange();
    });

    function handleExternalDataChange() {
      if (isCustomerRoute()) renderCustomerView();
      else renderAdminDashboard();
    }

    // -------------------------------------------------------------------------
    // 7.5. REFRESH HELPER
    // -------------------------------------------------------------------------
    function manualAdminRefresh() {
      syncWithSupabase(false);
      renderAdminDashboard();
      showToast('تم التحديث.', '🔄');
    }

    // -------------------------------------------------------------------------
    // 7.6. SOUND CHIME, SUPABASE SYNC & JSON BACKUP
    // -------------------------------------------------------------------------
    const DEFAULT_SUPABASE_CFG = {
      url: 'https://faoyijogqeqsoambvjuw.supabase.co',
      key: 'sb_publishable_98ueDC2oUK81xbrqK9Y2yw_oSpu0prF'
    };

    function isSoundEnabled() { return readJSON(KEYS.SOUND_ENABLED, true); }
    function toggleSoundChime() {
      const next = !isSoundEnabled();
      writeJSON(KEYS.SOUND_ENABLED, next);
      updateSoundButtonUI();
      if (next) playChimeTone();
    }
    function updateSoundButtonUI() {
      const btn = document.getElementById('btn-sound-toggle');
      if (btn) btn.textContent = isSoundEnabled() ? '🔔 الصوت: مفعّل' : '🔕 الصوت: صامت';
    }
    function playChimeTone() {
      if (!isSoundEnabled()) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.36);
      } catch (e) {}
    }
    function sbHeaders(cfg, extra) {
      const h = Object.assign({ 'apikey': cfg.key }, extra || {});
      // New-style keys (sb_publishable_...) are not JWTs: send them as apikey only
      if (!String(cfg.key).startsWith('sb_')) h['Authorization'] = 'Bearer ' + cfg.key;
      return h;
    }
    function getSupabaseConfig() {
      const saved = readJSON(KEYS.SUPABASE_CFG, null);
      if (saved && saved.url && saved.key) return saved;
      return DEFAULT_SUPABASE_CFG;
    }
    function saveSupabaseConfig() {
      const rawUrl = (document.getElementById('sb-url-input')?.value || '').trim();
      // Remove accidental /rest/v1 or trailing slashes so Supabase REST requests always hit the right endpoint
      const url = rawUrl
        .replace(/\/rest\/v1\/?.*$/i, '')
        .replace(/\/+$/, '');
      const key = (document.getElementById('sb-key-input')?.value || '').trim();
      if (!url || !key) {
        showToast('أدخل Supabase URL و Anon Key أولاً.', '⚠️');
        return;
      }
      const urlInput = document.getElementById('sb-url-input');
      if (urlInput) urlInput.value = url;
      writeJSON(KEYS.SUPABASE_CFG, { url, key });
      updateStorageBadges();
      showToast('تم حفظ إعدادات الربط السحابي.', '☁️');
      syncWithSupabase(true);
    }
    function clearSupabaseConfig() {
      try { localStorage.removeItem(KEYS.SUPABASE_CFG); } catch (e) {}
      const u = document.getElementById('sb-url-input');
      const k = document.getElementById('sb-key-input');
      if (u) u.value = '';
      if (k) k.value = '';
      updateStorageBadges();
      showToast('تم الفصل والعودة للتخزين المحلي.', '💻');
    }
    let pushRunning = false;
    let pushQueued = false;
    async function pushSupabaseSnapshot() {}
    async function doPushSupabaseSnapshot() {}
    async function syncWithSupabase() {}
    function copySupabaseSql() {
      const sql = document.getElementById('supabase-sql-snippet')?.textContent || '';
      const ta = document.createElement('textarea');
      ta.value = sql;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('تم نسخ كود SQL.', '📋');
    }
    function updateStorageBadges() {
      const cfg = getSupabaseConfig();
      const connected = Boolean(cfg && cfg.url && cfg.key);
      const pill = document.getElementById('storage-mode-pill');
      const badge = document.getElementById('db-status-badge');
      if (pill) pill.textContent = connected ? 'متصل بـ Supabase' : 'تخزين محلي';
      if (badge) badge.textContent = connected ? 'Supabase مفعّل' : 'تخزين محلي فقط';
    }
    function exportJsonBackup() {
      const payload = {
        cafe: 'JO STORY CAFE',
        exportedAt: new Date().toISOString(),
        customers: getCustomers(),
        requests: getRequests(),
        feedbacks: getFeedbacks(),
        activity: getActivity()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jostory-cafe-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('تم تصدير النسخة الاحتياطية JSON.', '⬇️');
    }
    function handleJsonImport(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (Array.isArray(parsed.customers)) writeJSON(KEYS.CUSTOMERS, parsed.customers);
          if (Array.isArray(parsed.requests)) writeJSON(KEYS.REQUESTS, parsed.requests);
          if (Array.isArray(parsed.feedbacks)) writeJSON(KEYS.FEEDBACK, parsed.feedbacks);
          if (Array.isArray(parsed.activity)) writeJSON(KEYS.ACTIVITY, parsed.activity);
          broadcastUpdate();
          renderAdminDashboard();
          showToast('تم استيراد البيانات بنجاح.', '⬆️');
        } catch (err) {
          showToast('ملف JSON غير صالح.', '⚠️');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    }

    // -------------------------------------------------------------------------
    // 8. QR STAND (Uses api.qrserver.com/v1/create-qr-code/)
    // -------------------------------------------------------------------------
    function getCustomerScanUrl() {
      let customBase = '';
      try { customBase = (localStorage.getItem(KEYS.BASE_URL) || '').trim(); } catch (e) {}
      const autoBase = window.location.href.split('?')[0].split('#')[0];
      // Ignore invalid or Supabase URLs accidentally saved in BASE_URL
      let raw = (customBase && !customBase.includes('supabase.co')) ? customBase : autoBase;
      try {
        const u = new URL(raw);
        u.hash = '';
        u.search = '';
        // Ensure trailing slash on directory paths so GitHub Pages doesn't redirect and drop ?mode=customer
        if (!u.pathname.endsWith('/') && !u.pathname.endsWith('.html')) {
          u.pathname += '/';
        }
        u.searchParams.set('mode', 'customer');
        return u.toString();
      } catch (e) {
        const clean = autoBase.replace(/\?.*$/, '').replace(/#.*$/, '');
        return `${clean}?mode=customer`;
      }
    }
    function handleBaseUrlChange(val) {
      try { localStorage.setItem(KEYS.BASE_URL, val.trim()); } catch (e) {}
      renderQRStand();
    }
    function renderQRStand() {
      const scanUrl = getCustomerScanUrl();
      const qrImg = document.getElementById('stand-qr-img');
      const fallback = document.getElementById('stand-qr-fallback');
      if (qrImg) {
        qrImg.style.display = 'block';
        if (fallback) fallback.style.display = 'none';
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(scanUrl)}`;
      }
      const t1 = document.getElementById('stand-target-url-text');
      const t2 = document.getElementById('qr-resolved-preview');
      if (t1) t1.textContent = scanUrl;
      if (t2) t2.textContent = scanUrl;
    }
    function copyCustomerScanLink() {
      const input = document.createElement('input');
      input.value = getCustomerScanUrl();
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast('تم نسخ رابط الجيست.', '📋');
    }
    function openCustomerPreviewTab() {
      window.open(getCustomerScanUrl(), '_blank', 'noopener');
    }

    // -------------------------------------------------------------------------
    // 9. ADMIN ACTIONS (Every action prefixed with active device label)
    // -------------------------------------------------------------------------
    function approveRequest(requestId) {
      const requests = getRequests();
      const req = requests.find(r => r.id === requestId && r.status === 'pending');
      if (!req) return;

      const customers = getCustomers();
      const customer = customers.find(c => c.id === req.customerId || c.phone === req.phone);
      if (!customer) return;

      req.status = 'approved';
      req.decidedAt = Date.now();

      if (req.type === 'redeem') {
        customer.stamps = 0;
        customer.redeemedCount = (customer.redeemedCount || 0) + 1;
        customer.lastVisitAt = Date.now();
        saveCustomers(customers);
        saveRequests(requests);
        logActivity(`🎁 صرف مكافأة (مشروب هدية + خصم 20%) للعميل ${customer.name}`);
        showToast(`تم صرف المكافأة وتصفير كارت ${customer.name}.`, '🎁');
      } else {
        if (customer.stamps < 10) customer.stamps += 1;
        customer.totalVisits = (customer.totalVisits || 0) + 1;
        customer.lastVisitAt = Date.now();
        customer.pendingFeedbackForReq = req.id;
        saveCustomers(customers);
        saveRequests(requests);
        logActivity(`✅ وافق على ختم زيارة لـ ${customer.name} (${customer.stamps}/10)`);
        showToast(`تمت الموافقة وإضافة ختم لـ ${customer.name}. سيظهر له مربع التقييم.`, '✅');
      }
      renderAdminDashboard();
    }

    function rejectRequest(requestId) {
      const requests = getRequests();
      const req = requests.find(r => r.id === requestId && r.status === 'pending');
      if (!req) return;
      req.status = 'rejected';
      req.decidedAt = Date.now();
      saveRequests(requests);
      logActivity(`❌ رفض طلب ${req.name} (${req.phone})`);
      renderAdminDashboard();
      showToast(`تم رفض طلب ${req.name}.`, '❌');
    }

    function handleAdminAddCustomer(e) {
      e.preventDefault();
      const name = (document.getElementById('admin-add-name')?.value || '').trim();
      const phone = normalizePhoneNumber(document.getElementById('admin-add-phone')?.value || '');
      if (!name || phone.length < 6) {
        showToast('أدخل الاسم ورقم الموبايل بشكل صحيح.', '⚠️');
        return;
      }
      const customers = getCustomers();
      if (customers.some(c => c.phone === phone)) {
        showToast('هذا الرقم مسجل بالفعل.', '⚠️');
        return;
      }
      customers.unshift({
        id: 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        name, phone, stamps: 0, totalVisits: 0, redeemedCount: 0, pendingFeedbackForReq: null, createdAt: Date.now()
      });
      saveCustomers(customers);
      logActivity(`➕ أضاف عميلاً جديداً: ${name} (${phone})`);
      document.getElementById('admin-add-name').value = '';
      document.getElementById('admin-add-phone').value = '';
      renderAdminDashboard();
      showToast(`تمت إضافة ${name}.`, '✅');
    }

    function adminAdjustStamp(customerId, delta) {
      // Cashier can ONLY add (+1), cannot subtract (-1)
      if (delta < 0 && !isOwnerSession()) {
        showToast('خصم الأختام مسموح للمالك فقط.', '🔒');
        return;
      }
      const customers = getCustomers();
      const c = customers.find(x => x.id === customerId);
      if (!c) return;
      const next = Math.max(0, Math.min(10, (c.stamps || 0) + delta));
      if (next === c.stamps) return;
      c.stamps = next;
      if (delta > 0) { c.totalVisits = (c.totalVisits || 0) + 1; c.lastVisitAt = Date.now(); }
      saveCustomers(customers);
      logActivity(`${delta > 0 ? '➕' : '➖'} تعديل يدوي لـ ${c.name}: الأختام الآن ${c.stamps}/10`);
      renderAdminDashboard();
      showToast(`أختام ${c.name}: ${c.stamps}/10.`, '☕');
    }

    function adminRedeemAndReset(customerId) {
      const customers = getCustomers();
      const c = customers.find(x => x.id === customerId);
      if (!c || c.stamps < 10) return;
      c.stamps = 0;
      c.redeemedCount = (c.redeemedCount || 0) + 1;
      saveCustomers(customers);
      logActivity(`🎁 صرف مكافأة الزيارة العاشرة لـ ${c.name}`);
      renderAdminDashboard();
      showToast(`تم صرف المكافأة وتصفير كارت ${c.name}.`, '🎁');
    }

    function adminDeleteCustomer(customerId) {
      // Strictly Owner only
      if (!isOwnerSession()) {
        showToast('حذف العملاء مسموح للمالك فقط.', '🔒');
        return;
      }
      const customers = getCustomers();
      const target = customers.find(x => x.id === customerId);
      if (!target) return;
      markCustomerDeleted(customerId);
      saveCustomers(customers.filter(x => x.id !== customerId));
      saveRequests(getRequests().filter(r => r.customerId !== customerId && r.phone !== target.phone));
      logActivity(`🗑️ حذف العميل: ${target.name}`);
      renderAdminDashboard();
      showToast(`تم حذف ${target.name}.`, '🗑️');
    }

    // -------------------------------------------------------------------------
    // 10. ADMIN RENDERERS
    // -------------------------------------------------------------------------
    function formatArabicTime(ts) {
      if (!ts) return '';
      return new Date(ts).toLocaleString('ar-EG', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' });
    }

    function renderAdminDashboard() {
      renderRecipeEditor();
      const customers = getCustomers();
      const requests = getRequests();
      const pending = requests.filter(r => r.status === 'pending');
      const feedbacks = getFeedbacks();
      const redeemedSum = customers.reduce((sum, c) => sum + (c.redeemedCount || 0), 0);

      if (lastKnownPendingCount !== -1 && pending.length > lastKnownPendingCount) playChimeTone();
      lastKnownPendingCount = pending.length;

      document.getElementById('kpi-total-customers').textContent = customers.length;
      document.getElementById('kpi-pending-requests').textContent = pending.length;
      document.getElementById('kpi-feedback-count').textContent = feedbacks.length;
      document.getElementById('kpi-redeemed-total').textContent = redeemedSum;
      const pendingBadge = document.getElementById('pending-badge-count');
      if (pendingBadge) pendingBadge.textContent = `${pending.length} طلب`;
      document.getElementById('tab-pending-pill').textContent = pending.length;
      document.getElementById('tab-feedback-pill').textContent = feedbacks.length;

      renderPendingRequests(pending, customers);
      renderAdminFeedback();
      renderCashierCustomers();
      renderActivityFeed();
      renderQRStand();
    }

    function renderPendingRequests(pendingList, customersList) {
      const container = document.getElementById('pending-requests-list');
      if (!container) return;
      if (pendingList.length === 0) {
        container.innerHTML = `<div class="bg-[#1a120b] border border-[#44301f] rounded-2xl p-6 text-center text-xs text-stone-400 font-bold">لا توجد طلبات معلقة حالياً.</div>`;
        return;
      }
      container.innerHTML = pendingList.map(req => {
        const cust = customersList.find(c => c.id === req.customerId || c.phone === req.phone);
        const stamps = cust ? cust.stamps : 0;
        const isRedeem = req.type === 'redeem';
        return `
          <div class="rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3 ${
            isRedeem ? 'bg-emerald-950/30 border-emerald-500/60' : 'bg-[#1a120b] border-[#44301f]'
          }">
            <div class="space-y-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-sm font-black text-white">${req.name}</span>
                <span class="text-xs font-bold text-stone-400" dir="ltr">${req.phone}</span>
                <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-lg ${
                  isRedeem ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-[#2f2115] text-[#d4af37] border border-[#44301f]'
                }">
                  ${isRedeem ? '🎁 طلب صرف مكافأة' : `✋ طلب ختم زيارة (${stamps}/10)`}
                </span>
              </div>
              <p class="text-[11px] text-stone-400">${formatArabicTime(req.requestedAt)}</p>
            </div>
            <div class="flex items-center gap-2">
              <button onclick="approveRequest('${req.id}')"
                class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition shadow">
                ${isRedeem ? '✅ موافقة وصرف' : '✅ موافقة وإضافة ختم'}
              </button>
              <button onclick="rejectRequest('${req.id}')"
                class="px-3.5 py-2 rounded-xl bg-red-950/80 hover:bg-red-900 text-red-200 border border-red-800/60 text-xs font-black transition">
                ❌ رفض
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderAdminFeedback() {
      const container = document.getElementById('admin-feedback-list');
      const avgEl = document.getElementById('avg-rating-display');
      if (!container) return;
      const list = getFeedbacks();

      if (list.length === 0) {
        if (avgEl) avgEl.textContent = '—';
        container.innerHTML = `<div class="bg-[#1a120b] border border-[#44301f] rounded-2xl p-6 text-center text-xs text-stone-400 font-bold">لا توجد تقييمات أو آراء من العملاء حتى الآن.</div>`;
        return;
      }

      const avg = (list.reduce((s, f) => s + (f.rating || 0), 0) / list.length).toFixed(1);
      if (avgEl) avgEl.textContent = `⭐ ${avg} / 5`;

      container.innerHTML = list.map(f => `
        <div class="bg-[#1a120b] border border-[#44301f] rounded-2xl p-4 space-y-2">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span class="text-sm font-black text-white">${f.name}</span>
              <span class="text-xs text-stone-400 mr-2" dir="ltr">${f.phone}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-sm tracking-wide text-[#d4af37]">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</span>
              <span class="text-[11px] text-stone-500">${formatArabicTime(f.createdAt)}</span>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-[#fdf6e3] font-semibold bg-[#241910] border border-[#44301f] rounded-xl p-3 leading-relaxed">
            ${f.comment || '(تقييم بالنجوم فقط بدون تعليق نصي)'}
          </p>
        </div>
      `).join('');
    }

    // -------------------------------------------------------------------------
    // WIN-BACK: customers who stopped stamping
    // -------------------------------------------------------------------------
    const INACTIVE_DAYS = 10;

    function daysSinceLastVisit(c) {
      const t = c.lastVisitAt || c.createdAt || 0;
      if (!t) return 0;
      return Math.floor((Date.now() - t) / 86400000);
    }
    function isInactiveCustomer(c) {
      return daysSinceLastVisit(c) >= INACTIVE_DAYS;
    }
    function remainingStampsText(c) {
      const left = Math.max(0, 10 - (c.stamps || 0));
      if (left === 0) return 'كارتك مكتمل وهديتك مستنياك';
      if (left === 1) return 'فاضلك ختم واحد وتخلص';
      if (left === 2) return 'فاضلك ختمين وتخلص';
      return `فاضلك ${left} أختام وتخلص`;
    }
    function buildWinbackMessage(c) {
      return `أهلاً يا فندم ${c.name} ☕\nوحشتنا في JO STORY CAFE!\n${remainingStampsText(c)} وتاخد مشروبك الهدية 🎁\nقهوتك مستنية حضرتك، نورنا في أي وقت.`;
    }
    function toWhatsappNumber(phone) {
      let n = String(phone || '').replace(/[^\d]/g, '');
      if (n.startsWith('00')) n = n.slice(2);
      else if (n.startsWith('0')) n = '20' + n.slice(1); // Egyptian local format 01xxxxxxxxx
      return n;
    }
    function sendWinbackWhatsapp(customerId) {
      const customers = getCustomers();
      const c = customers.find(x => x.id === customerId);
      if (!c) return;
      const url = `https://wa.me/${toWhatsappNumber(c.phone)}?text=${encodeURIComponent(buildWinbackMessage(c))}`;
      window.open(url, '_blank', 'noopener');
      c.lastWinbackAt = Date.now();
      saveCustomers(customers);
      logActivity(`📲 فتح رسالة واتساب لـ ${c.name} (غايب ${daysSinceLastVisit(c)} يوم)`);
      renderCashierCustomers();
    }

    function renderCashierCustomers() {
      const container = document.getElementById('cashier-customers-list');
      if (!container) return;
      const q = (document.getElementById('cashier-customer-search')?.value || '').trim().toLowerCase();
      const all = getCustomers();
      const filtered = q ? all.filter(c => c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q)) : all;

      if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-[#1a120b] border border-[#44301f] rounded-2xl p-5 text-center text-xs text-stone-400 font-bold">لا توجد بيانات مطابقة.</div>`;
        return;
      }

      container.innerHTML = filtered.map(c => {
        const ready = c.stamps >= 10;
        return `
          <div class="rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3 ${
            ready ? 'bg-emerald-950/35 border-emerald-500/60' : 'bg-[#1a120b] border-[#44301f]'
          }">
            <div class="space-y-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-sm font-black text-white">${c.name}</span>
                <span class="text-xs font-bold text-stone-400" dir="ltr">${c.phone}</span>
              </div>
              <div class="flex items-center gap-3 flex-wrap text-xs font-extrabold">
                <span class="${ready ? 'text-emerald-300' : 'text-[#d4af37]'}">الأختام: ${c.stamps} / 10</span>
                <span class="text-stone-400">هدايا: ${c.redeemedCount || 0}</span>
                ${isInactiveCustomer(c) ? `<span class="px-2 py-0.5 rounded-full bg-amber-900/50 text-amber-300 border border-amber-700/50">⏰ غايب ${daysSinceLastVisit(c)} يوم</span>` : ''}
              </div>
              ${c.lastWinbackAt ? `<div class="text-[10px] text-stone-500 font-bold">آخر رسالة: منذ ${Math.floor((Date.now() - c.lastWinbackAt) / 86400000)} يوم</div>` : ''}
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${isInactiveCustomer(c) ? `<button onclick="sendWinbackWhatsapp('${c.id}')" class="px-3 py-1.5 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs font-black">📲 ابعت واتساب</button>` : ''}
              <button onclick="adminAdjustStamp('${c.id}', 1)" class="px-2.5 py-1.5 rounded-xl bg-[#2f2115] hover:bg-[#44301f] text-xs font-black text-[#d4af37] border border-[#44301f]">+1</button>
              ${isOwnerSession() ? `<button onclick="adminAdjustStamp('${c.id}', -1)" class="px-2.5 py-1.5 rounded-xl bg-[#2f2115] hover:bg-[#44301f] text-xs font-bold text-stone-300 border border-[#44301f]">-1</button>` : ''}
              ${ready ? `<button onclick="adminRedeemAndReset('${c.id}')" class="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#1a120b] text-xs font-black">🎁 صرف</button>` : ''}
              ${isOwnerSession() ? `<button onclick="adminDeleteCustomer('${c.id}')" class="px-2.5 py-1.5 rounded-xl bg-red-950/70 hover:bg-red-900 text-red-200 border border-red-800/50 text-xs font-bold">🗑️</button>` : ''}
            </div>
          </div>
        `;
      }).join('');
    }

    function renderActivityFeed() {
      const container = document.getElementById('cashier-activity-feed');
      if (!container) return;
      const items = getActivity();
      container.innerHTML = items.length === 0
        ? `<div class="bg-[#1a120b] border border-[#44301f] rounded-2xl p-4 text-center text-xs text-stone-500 font-bold">لا توجد أنشطة مسجلة بعد.</div>`
        : items.map(a => {
            const isOwner = a.text.startsWith('[المالك]') || a.text.startsWith('[الجهاز الشخصي]');
            const isCashier = a.text.startsWith('[الكاشير]');
            const badgeColor = isOwner
              ? 'border-r-4 border-r-emerald-400'
              : isCashier
                ? 'border-r-4 border-r-[#d4af37]'
                : '';
            return `
              <div class="bg-[#1a120b] border border-[#44301f] ${badgeColor} rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                <span class="font-bold text-[#fdf6e3]">${a.text}</span>
                <span class="text-[11px] text-stone-400 shrink-0">${a.time}</span>
              </div>
            `;
          }).join('');
    }

    // -------------------------------------------------------------------------
    // 11. GUEST TABS, LOYALTY CARD & POST-APPROVAL FEEDBACK
    // -------------------------------------------------------------------------
    function switchGuestTab(tab) {
      const isCard = tab === 'card';
      document.getElementById('guest-panel-card').classList.toggle('hidden', !isCard);
      document.getElementById('guest-panel-menu').classList.toggle('hidden', isCard);
      document.getElementById('guest-tab-btn-card').className = isCard
        ? 'py-2 px-3 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 bg-[#d4af37] text-[#1a120b]'
        : 'py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 text-stone-300 hover:text-white';
      document.getElementById('guest-tab-btn-menu').className = !isCard
        ? 'py-2 px-3 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 bg-[#d4af37] text-[#1a120b]'
        : 'py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 text-stone-300 hover:text-white';
    }

    function normalizePhoneNumber(input) {
      const arDigits = '٠١٢٣٤٥٦٧٨٩';
      return String(input || '')
        .replace(/[٠-٩]/g, ch => String(arDigits.indexOf(ch)))
        .replace(/[^\d+]/g, '');
    }

    async function handleCustomerRegisterSubmit(e) {
      e.preventDefault();
      const name = (document.getElementById('cust-reg-name')?.value || '').trim();
      const phone = normalizePhoneNumber(document.getElementById('cust-reg-phone')?.value || '');
      if (!name || phone.length < 6) {
        showToast('يرجى إدخال الاسم ورقم الموبايل بشكل صحيح.', '⚠️');
        return;
      }

      // Pull latest cloud snapshot first so mobile registration never overwrites cashier records
      await syncWithSupabase(false);

      const customers = getCustomers();
      let customer = customers.find(c => c.phone === phone);
      if (!customer) {
        customer = {
          id: 'cust_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
          name, phone, stamps: 0, totalVisits: 0, redeemedCount: 0, pendingFeedbackForReq: null, createdAt: Date.now()
        };
        customers.unshift(customer);
        saveCustomers(customers);
        logActivity(`👤 عميل جديد سجّل من الموبايل: ${customer.name} (${customer.phone})`, false);
      } else {
        customer.name = name;
        saveCustomers(customers);
      }

      writeJSON(KEYS.ACTIVE_CUST_ID, customer.id);
      await pushSupabaseSnapshot();
      await syncWithSupabase(false);
      renderCustomerView();
      showToast(`أهلاً ${customer.name} في JO STORY CAFE!`, '☕');
    }

    function switchCustomerAccount() {
      try { localStorage.removeItem(KEYS.ACTIVE_CUST_ID); } catch (e) {}
      document.getElementById('cust-reg-name').value = '';
      document.getElementById('cust-reg-phone').value = '';
      renderCustomerView();
    }

    async function requestTodayStamp() {
      const custId = readJSON(KEYS.ACTIVE_CUST_ID, null);
      if (!custId) return;
      await syncWithSupabase(false);
      const customer = getCustomers().find(c => c.id === custId);
      if (!customer || customer.stamps >= 10) return;

      const requests = getRequests();
      if (requests.some(r => (r.customerId === customer.id || r.phone === customer.phone) && r.status === 'pending')) {
        renderCustomerView();
        return;
      }

      requests.unshift({
        id: 'req_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        customerId: customer.id, name: customer.name, phone: customer.phone,
        type: 'stamp', status: 'pending', requestedAt: Date.now()
      });
      saveRequests(requests);
      logActivity(`✋ طلب ختم زيارة اليوم من ${customer.name} (${customer.phone})`, false);
      await pushSupabaseSnapshot();
      renderCustomerView();
      showToast('تم إرسال طلبك للكاشير... في انتظار الموافقة.', '⏳');
    }

    function requestRewardRedemption() {
      const custId = readJSON(KEYS.ACTIVE_CUST_ID, null);
      if (!custId) return;
      const customer = getCustomers().find(c => c.id === custId);
      if (!customer || customer.stamps < 10) return;

      const requests = getRequests();
      if (requests.some(r => (r.customerId === customer.id || r.phone === customer.phone) && r.status === 'pending')) return;

      requests.unshift({
        id: 'req_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        customerId: customer.id, name: customer.name, phone: customer.phone,
        type: 'redeem', status: 'pending', requestedAt: Date.now()
      });
      saveRequests(requests);
      logActivity(`🎁 طلب صرف مكافأة من ${customer.name} (${customer.phone})`, false);
      renderCustomerView();
      showToast('تم إرسال طلب صرف المكافأة للكاشير.', '🎁');
    }

    async function checkCustomerRequestStatus() {
      await syncWithSupabase(false);
      renderCustomerView();
      showToast('تم تحديث حالة بطاقتك.', '🔄');
    }

    function setFeedbackRating(stars) {
      selectedFeedbackRating = stars;
      document.querySelectorAll('.star-btn').forEach(btn => {
        const val = Number(btn.getAttribute('data-star'));
        btn.textContent = val <= stars ? '★' : '☆';
        btn.className = `star-btn text-3xl transition hover:scale-110 ${val <= stars ? 'text-[#d4af37]' : 'text-stone-500'}`;
      });
    }

    function handleFeedbackSubmit(e) {
      e.preventDefault();
      const custId = readJSON(KEYS.ACTIVE_CUST_ID, null);
      const customers = getCustomers();
      const customer = customers.find(c => c.id === custId);
      if (!customer) return;

      const comment = (document.getElementById('feedback-comment-input')?.value || '').trim();
      const feedbacks = getFeedbacks();
      feedbacks.unshift({
        id: 'fb_' + Date.now(),
        customerId: customer.id,
        name: customer.name,
        phone: customer.phone,
        rating: selectedFeedbackRating,
        comment,
        createdAt: Date.now()
      });

      customer.pendingFeedbackForReq = null;
      saveFeedbacks(feedbacks);
      saveCustomers(customers);
      logActivity(`⭐ تقييم جديد (${selectedFeedbackRating}/5) من ${customer.name}`, false);
      document.getElementById('feedback-comment-input').value = '';
      renderCustomerView();
      showToast('شكراً لتقييمك! رأيك يهمنا في JO STORY CAFE.', '💛');
    }

    function dismissFeedbackBox() {
      const custId = readJSON(KEYS.ACTIVE_CUST_ID, null);
      const customers = getCustomers();
      const customer = customers.find(c => c.id === custId);
      if (customer) {
        customer.pendingFeedbackForReq = null;
        saveCustomers(customers);
      }
      renderCustomerView();
    }

    function renderCustomerView() {
      const custId = readJSON(KEYS.ACTIVE_CUST_ID, null);
      const customer = custId ? getCustomers().find(c => c.id === custId) : null;

      const regBox = document.getElementById('customer-register-box');
      const cardBox = document.getElementById('customer-card-box');

      if (!customer) {
        regBox.classList.remove('hidden');
        cardBox.classList.add('hidden');
        return;
      }

      regBox.classList.add('hidden');
      cardBox.classList.remove('hidden');

      const winbackBanner = document.getElementById('card-winback-banner');
      if (winbackBanner) {
        if (isInactiveCustomer(customer)) {
          winbackBanner.textContent = `☕ وحشتنا يا ${customer.name}! ${remainingStampsText(customer)} وتاخد مشروبك الهدية 🎁`;
          winbackBanner.classList.remove('hidden');
        } else {
          winbackBanner.classList.add('hidden');
        }
      }
      document.getElementById('card-cust-name').textContent = customer.name;
      document.getElementById('card-cust-phone').textContent = customer.phone;
      document.getElementById('card-cust-redeemed').textContent = customer.redeemedCount || 0;
      document.getElementById('card-stamps-count').textContent = `${customer.stamps} / 10`;

      const remaining = Math.max(0, 10 - customer.stamps);
      document.getElementById('card-remaining-text').textContent =
        remaining === 0 ? 'مبروك! كارتك مكتمل' : `متبقي ${remaining} ${remaining === 1 ? 'زيارة' : 'زيارات'}`;
      document.getElementById('card-progress-bar').style.width = `${Math.min(100, (customer.stamps / 10) * 100)}%`;

      const grid = document.getElementById('card-stamps-grid');
      grid.innerHTML = '';
      for (let i = 1; i <= 10; i++) {
        const stamped = i <= customer.stamps;
        const tenth = i === 10;
        const slot = document.createElement('div');
        slot.className = stamped
          ? `aspect-square rounded-2xl flex flex-col items-center justify-center border-2 animate-stamp-confirm ${
              tenth ? 'bg-[#f0cf65] border-white text-[#1a120b]' : 'bg-[#d4af37] border-[#fdf6e3]/70 text-[#1a120b]'
            }`
          : `aspect-square rounded-2xl flex flex-col items-center justify-center border border-dashed ${
              tenth ? 'border-[#d4af37] bg-[#2f2115] text-[#d4af37]' : 'border-[#44301f] bg-[#1a120b] text-stone-400'
            }`;
        slot.innerHTML = stamped
          ? `<span class="text-base leading-none">${tenth ? '🎁' : '☕'}</span><span class="text-[10px] font-black mt-1">${tenth ? 'هدية' : '#' + i}</span>`
          : `<span class="text-xs font-black">${tenth ? '🎁 10' : i}</span><span class="text-[9px] font-bold mt-0.5">${tenth ? 'هدية' : 'ختم'}</span>`;
        grid.appendChild(slot);
      }

      const requests = getRequests().filter(r => r.customerId === customer.id || r.phone === customer.phone);
      const pendingReq = requests.find(r => r.status === 'pending');
      const latestReq = requests[0];

      const celebrationBox = document.getElementById('card-celebration-box');
      const pendingBox = document.getElementById('card-pending-box');
      const rejectedBox = document.getElementById('card-rejected-box');
      const feedbackBox = document.getElementById('post-approval-feedback-box');
      const stampBtn = document.getElementById('btn-request-stamp');

      const isTenth = customer.stamps >= 10;
      celebrationBox.classList.toggle('hidden', !isTenth);
      stampBtn.classList.toggle('hidden', isTenth);

      if (pendingReq) {
        pendingBox.classList.remove('hidden');
        stampBtn.disabled = true;
        stampBtn.classList.add('opacity-65', 'cursor-not-allowed');
      } else {
        pendingBox.classList.add('hidden');
        stampBtn.disabled = false;
        stampBtn.classList.remove('opacity-65', 'cursor-not-allowed');
      }

      rejectedBox.classList.toggle('hidden', !(!pendingReq && latestReq && latestReq.status === 'rejected'));

      const showFb = Boolean(customer.pendingFeedbackForReq);
      feedbackBox.classList.toggle('hidden', !showFb);
      if (showFb) setFeedbackRating(selectedFeedbackRating);
    }

    // -------------------------------------------------------------------------
    // 12. TOAST & BOOT ROUTER (4-second Supabase polling)
    // -------------------------------------------------------------------------
    let toastTimer = null;
    function showToast(msg, icon = '☕') {
      const box = document.getElementById('app-toast');
      document.getElementById('app-toast-text').textContent = msg;
      document.getElementById('app-toast-icon').textContent = icon;
      box.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => box.classList.add('hidden'), 3600);
    }
    function hideToast() { document.getElementById('app-toast').classList.add('hidden'); }

    function bootAdminMode() {
      document.getElementById('admin-pin-screen').classList.add('hidden');
      document.getElementById('admin-dashboard-shell').classList.remove('hidden');
      applyRBACUI();
      switchAdminTab('requests');
      updateStorageBadges();
      updateSoundButtonUI();
      try {
        const savedBase = localStorage.getItem(KEYS.BASE_URL) || '';
        const baseInput = document.getElementById('qr-base-url-input');
        if (baseInput && savedBase) baseInput.value = savedBase;
      } catch (e) {}
      const sbCfg = getSupabaseConfig();
      if (sbCfg) {
        if (document.getElementById('sb-url-input')) document.getElementById('sb-url-input').value = sbCfg.url || '';
        if (document.getElementById('sb-key-input')) document.getElementById('sb-key-input').value = sbCfg.key || '';
      }
      renderAdminDashboard();
      if (sbCfg && sbCfg.url && sbCfg.key) {
        syncWithSupabase(false);
        setInterval(() => syncWithSupabase(false), 4000);
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      renderLogos();
      if (isCustomerRoute()) {
        document.getElementById('admin-pin-screen').remove();
        document.getElementById('admin-dashboard-shell').remove();
        document.getElementById('customer-locked-shell').classList.remove('hidden');
        renderMenuCategoryPills();
        renderGuestMenu();
        renderCustomerView();
        const sbCfg = getSupabaseConfig();
        if (sbCfg && sbCfg.url && sbCfg.key) {
          syncWithSupabase(false);
          setInterval(() => syncWithSupabase(false), 4000);
        }
      } else {
        document.getElementById('customer-locked-shell').remove();
        selectLoginRole('cashier');
        if (isAdminUnlocked()) bootAdminMode();
        else document.getElementById('admin-pin-screen').classList.remove('hidden');
      }
    });

// =========================================================================
// NEXT SCRIPT BLOCK
// =========================================================================

// SECURE DATA LAYER: replaces the old shared-JSON sync and PIN login
const db = supabase.createClient('https://faoyijogqeqsoambvjuw.supabase.co',
  'sb_publishable_98ueDC2oUK81xbrqK9Y2yw_oSpu0prF',
  { auth: { storageKey: isCustomerRoute() ? 'jo_customer' : 'jo_staff' } });
// the customer page and the staff page must never share a cache (same browser, two tabs)
if (isCustomerRoute()) ['CUSTOMERS', 'REQUESTS', 'FEEDBACK', 'RECIPES', 'ACTIVE_CUST_ID', 'ACTIVITY']
  .forEach(k => KEYS[k] += '_cust');
[KEYS.CUSTOMERS, KEYS.REQUESTS, KEYS.FEEDBACK].forEach(k => writeJSON(k, []));
writeJSON(KEYS.RECIPES, {}); writeJSON(KEYS.ACTIVE_CUST_ID, null);

const clean = v => String(v || '').replace(/[<>&"'`\\]/g, ''); // names can never become code
const ms = v => v ? Date.parse(v) : 0;
const must = async q => { const { data, error } = await q; if (error) throw error; return data; };
const uid = async () => (await db.auth.getSession()).data.session?.user.id;
const act = async work => {
  try { await work(); await syncWithSupabase(false); }
  catch (e) { showToast(e.code === '23505' ? 'متسجل أو مطلوب قبل كده' : e.message, '⚠️'); }
};

pushSupabaseSnapshot = async function () {};
const dataSnapshot = () => [KEYS.CUSTOMERS, KEYS.REQUESTS, KEYS.FEEDBACK, KEYS.RECIPES, KEYS.ACTIVE_CUST_ID]
  .map(k => localStorage.getItem(k)).join('|');
syncWithSupabase = async function () {
  const before = dataSnapshot();
  const redraw = () => { if (dataSnapshot() !== before) handleExternalDataChange(); };
  try {
    const me = await uid();
    const recipes = {};
    (await must(db.from('recipes').select('*'))).forEach(r => recipes[r.item_name] = { t: clean(r.body), at: 1 });
    writeJSON(KEYS.RECIPES, recipes);
    if (!me) return redraw();
    const cs = await must(db.from('customers').select('*').order('created_at', { ascending: false }));
    const rs = await must(db.from('requests').select('*').order('id', { ascending: false }));
    const fs = await must(db.from('feedback').select('*').order('id', { ascending: false }));
    const byId = {};
    const customers = cs.map(c => byId[c.id] = {
      id: c.id, name: clean(c.name), phone: clean(c.phone), stamps: c.stamps, totalVisits: c.total_visits,
      redeemedCount: c.redeemed_count, lastVisitAt: ms(c.last_visit_at), lastWinbackAt: ms(c.last_winback_at),
      createdAt: ms(c.created_at), pendingFeedbackForReq: null });
    if (isCustomerRoute() && byId[me]) {
      const last = rs.find(r => r.status === 'approved');
      if (last && Date.now() - ms(last.created_at) < 86400000 && localStorage.getItem('jo_fb_done') !== String(last.id)
          && !fs.some(f => ms(f.created_at) > ms(last.created_at))) byId[me].pendingFeedbackForReq = String(last.id);
      writeJSON(KEYS.ACTIVE_CUST_ID, me);
    }
    writeJSON(KEYS.CUSTOMERS, customers);
    writeJSON(KEYS.REQUESTS, rs.map(r => ({ id: String(r.id), customerId: r.customer_id, type: r.type, status: r.status,
      name: byId[r.customer_id]?.name, phone: byId[r.customer_id]?.phone, requestedAt: ms(r.created_at) })));
    writeJSON(KEYS.FEEDBACK, fs.map(f => ({ id: f.id, customerId: f.customer_id, rating: f.rating, comment: clean(f.comment),
      name: byId[f.customer_id]?.name, phone: byId[f.customer_id]?.phone, createdAt: ms(f.created_at) })));
    redraw();
  } catch (e) { console.warn('sync', e.message); }
};

// CAPTCHA (Cloudflare Turnstile): the widget is drawn once its form is visible
const captcha = {};
setInterval(() => {
  ['cust-reg-name', 'admin-pin-input'].forEach(id => {
    const form = document.getElementById(id)?.closest('form');
    if (!window.turnstile || !form || id in captcha || !form.offsetParent) return;
    const box = document.createElement('div');
    box.style.margin = '8px 0';
    form.insertBefore(box, form.querySelector('[type="submit"]')?.closest('form > *') || null);
    captcha[id] = turnstile.render(box, { sitekey: '0x4AAAAAAG7cg6yWSUzaqstE', theme: 'dark' });
  });
}, 500);
const captchaToken = id => captcha[id] !== undefined ? turnstile.getResponse(captcha[id]) : undefined;
const captchaReset = id => captcha[id] !== undefined && turnstile.reset(captcha[id]);

// short login names instead of typing the full email
const STAFF_LOGINS = { 'admin': 'jostoryadmin777@gmail.com', 'ادمن': 'jostoryadmin777@gmail.com',
  'cashier': 'jostory33@gmail.com', 'كاشير': 'jostory33@gmail.com' };
const staffEmail = v => { const k = v.trim().toLowerCase(); return STAFF_LOGINS[k] || k; };

// staff actions
const answer = (id, approve) => act(() => must(db.rpc('handle_request', { req: Number(id), approve })));
approveRequest = id => answer(id, true);
rejectRequest = id => answer(id, false);
adminAdjustStamp = (cid, delta) => act(() => must(db.rpc('adjust_stamp', { cid, delta })));
adminDeleteCustomer = cid => confirm('حذف العميل نهائياً؟') && act(() => must(db.from('customers').delete().eq('id', cid)));
adminRedeemAndReset = () => showToast('العميل يطلب الهدية من كارته وإنت توافق.', '🎁');
handleAdminAddCustomer = e => { e.preventDefault(); showToast('العميل يسجّل من تليفونه بمسح الـ QR.', '📱'); };
const oldWinback = sendWinbackWhatsapp;
sendWinbackWhatsapp = cid => { oldWinback(cid); act(() => must(db.rpc('mark_winback', { cid }))); };
setRecipeEntry = (name, text) => act(() => must(text === null
  ? db.from('recipes').delete().eq('item_name', name)
  : db.from('recipes').upsert({ item_name: name, body: text })));

// customer actions
handleCustomerRegisterSubmit = async function (e) {
  e.preventDefault();
  const name = clean(document.getElementById('cust-reg-name').value).trim();
  const phone = normalizePhoneNumber(document.getElementById('cust-reg-phone').value);
  if (!name || !/^\+?[0-9]{6,15}$/.test(phone)) return showToast('اكتب الاسم ورقم صحيح.', '⚠️');
  await act(async () => {
    if (!await uid()) {
      try { await must(db.auth.signInAnonymously({ options: { captchaToken: captchaToken('cust-reg-name') } })); }
      finally { captchaReset('cust-reg-name'); }
    }
    await must(db.from('customers').insert({ id: await uid(), name, phone }));
  });
};
const ask = type => act(async () => must(db.from('requests').insert({ customer_id: await uid(), type })));
requestTodayStamp = () => ask('stamp');
requestRewardRedemption = () => ask('redeem');
checkCustomerRequestStatus = () => syncWithSupabase(false);
switchCustomerAccount = () => showToast('الكارت ده مربوط بالتليفون ده.', 'ℹ️');
handleFeedbackSubmit = async function (e) {
  e.preventDefault();
  const comment = clean(document.getElementById('feedback-comment-input').value).trim().slice(0, 500);
  await act(async () => must(db.from('feedback').insert({ customer_id: await uid(), rating: selectedFeedbackRating, comment })));
};
dismissFeedbackBox = () => {
  const c = getCustomers()[0];
  if (c) localStorage.setItem('jo_fb_done', c.pendingFeedbackForReq);
  syncWithSupabase(false);
};

// staff login: email + password; the role comes from the database
getStoredOwnerPin = getStoredCashierPin = () => crypto.randomUUID(); // old PINs are disabled
handleAdminPinSubmit = async function (e) {
  e.preventDefault();
  try {
    await must(db.auth.signInWithPassword({ email: staffEmail(document.getElementById('staff-email').value),
      password: document.getElementById('admin-pin-input').value,
      options: { captchaToken: captchaToken('admin-pin-input') } })).finally(() => captchaReset('admin-pin-input'));
    const staff = await must(db.from('staff').select('role').maybeSingle());
    if (!staff) { await db.auth.signOut(); return showToast('الحساب مالوش صلاحية.', '❌'); }
    sessionStorage.setItem(KEYS.ADMIN_UNLOCKED, '1');
    sessionStorage.setItem(KEYS.SESSION_ROLE, staff.role);
    document.getElementById('admin-pin-input').value = '';
    bootAdminMode();
    await syncWithSupabase(false);
  } catch (err) { showToast(err.message, '❌'); }
};
const oldLock = lockAdminSession;
lockAdminSession = async () => {
  await db.auth.signOut();
  [KEYS.CUSTOMERS, KEYS.REQUESTS, KEYS.FEEDBACK].forEach(k => writeJSON(k, []));
  oldLock();
};

document.addEventListener('DOMContentLoaded', async () => {
  const pin = document.getElementById('admin-pin-input');
  if (pin) {
    ['maxlength', 'inputmode', 'pattern'].forEach(a => pin.removeAttribute(a));
    pin.type = 'password'; pin.placeholder = 'الباسورد';
    const email = document.createElement('input');
    email.id = 'staff-email'; email.type = 'text'; email.autocomplete = 'username'; email.required = true;
    email.placeholder = 'اسم الدخول: admin أو cashier'; email.className = pin.className; email.style.marginBottom = '8px';
    pin.before(email);
    document.getElementById('login-pin-label').style.display = 'none';
    // hide the old PIN and Supabase settings cards
    ['new-owner-pin-input', 'sb-url-input'].forEach(id => {
      const card = document.getElementById(id)?.closest('.rounded-3xl');
      if (card) card.style.display = 'none';
    });
    // staff only: never sign a customer out, their card is tied to this session
    if (!isCustomerRoute()) {
      if (!isAdminUnlocked()) await db.auth.signOut({ scope: 'local' });
      else if (!await uid()) lockAdminSession();
    }
  }
  syncWithSupabase(false);
  setInterval(() => { if (!document.hidden) syncWithSupabase(false); }, 4000);
});

// =========================================================================
// NEXT SCRIPT BLOCK
// =========================================================================

// TABLE ORDERS (test). All text goes through textContent.
const cart = {};
const STATUS = { new: '⏳ مستني', accepted: '👨‍🍳 بيتحضّر', done: '✅ اتسلّم', rejected: '❌ اترفض' };
let orderRows = [], panelOpen = false, lastNew = 0, audio;
function node(tag, text, parent, cls) {
  const e = document.createElement(tag); e.textContent = text || ''; if (cls) e.className = cls;
  if (parent) parent.appendChild(e); return e;
}
const BTN = 'px-3 py-2 m-1 rounded-xl bg-[#d4af37] text-[#1a120b] font-black text-sm';
const fab = node('button', '', document.body, BTN + ' fixed bottom-20 left-3 z-[150] shadow-2xl hidden');
const panel = node('div', '', document.body, 'fixed inset-0 z-[160] flex items-end sm:items-center justify-center bg-black/70 text-[#fdf6e3] text-right hidden');
const tableBox = document.createElement('input'), noteBox = document.createElement('input');
[tableBox, noteBox].forEach(i => i.className = 'w-full my-1 p-2 rounded-xl bg-[#241910] border border-[#44301f] text-white');
tableBox.type = 'number'; tableBox.placeholder = 'رقم الترابيزة'; 
noteBox.placeholder = 'ملاحظة (مثلاً: سكر زيادة)'; noteBox.maxLength = 200;
const sheet = node('div', '', panel, 'w-full max-w-md max-h-[88vh] overflow-y-auto bg-[#241910] border-2 border-[#d4af37]/60 rounded-t-3xl sm:rounded-3xl p-4 shadow-2xl');
panel.onclick = e => { if (e.target === panel) { panelOpen = false; draw(); } };
const isStaff = () => !isCustomerRoute() && isAdminUnlocked();
fab.onclick = () => { panelOpen = true; draw(); };

const oldOpenRecipe = openRecipe;
openRecipe = (catId, idx) => {
  oldOpenRecipe(catId, idx);
  if (!isCustomerRoute()) return;
  const item = MENU_CATEGORIES.find(c => c.id === catId).items[idx];
  // "40S-55D" means two sizes: one button for each
  const two = String(item.price).match(/^(\d+)s-(\d+)d$/i);
  const options = two
    ? [[item.name + ' (سنجل)', Number(two[1])], [item.name + ' (دبل)', Number(two[2])]]
    : [[item.name, Number(item.price)]];
  options.forEach(([name, price]) => {
    if (isNaN(price)) return;
    const label = two ? '➕ ' + name.slice(item.name.length + 1) + ' · ' + price + ' EGP' : '➕ أضف للطلب';
    const btn = node('button', label, document.querySelector('#recipe-modal > div'), BTN + ' w-full');
    btn.onclick = () => {
      cart[name] = { price, qty: Math.min(20, (cart[name]?.qty || 0) + 1) };
      closeRecipeModal(); showToast('اتضاف للطلب', '🛒'); draw();
    };
  });
};

// orders that are accepted or served and not paid yet
const billOf = cid => orderRows.filter(o => o.customer_id === cid && !o.paid && (o.status === 'accepted' || o.status === 'done'))
  .reduce((n, o) => n + Number(o.total), 0);
const nameOf = cid => {
  const c = getCustomers().find(x => x.id === cid);
  return !c ? '' : regulars[c.phone] ? regulars[c.phone] + ' (' + c.phone + ')' : c.name;
};

// staff: a real tab next to the others
const tabs = document.getElementById('admin-tab-btn-requests')?.parentElement;
const ordersPanel = node('section', '', null, 'hidden space-y-3 text-right text-[#fdf6e3]');
const tabBtn = node('button', '🛎️ الطلبات', null);
const TAB = 'py-2.5 px-2.5 rounded-xl text-xs font-black transition ';
tabBtn.id = 'admin-tab-btn-orders'; ordersPanel.id = 'admin-panel-orders';
tabBtn.onclick = () => switchAdminTab('orders');
if (tabs) {
  tabs.insertBefore(tabBtn, tabs.children[1]);
  tabs.style.gridTemplateColumns = 'repeat(auto-fit, minmax(100px, 1fr))';
  document.getElementById('admin-panel-requests').before(ordersPanel);
}
const oldSwitch = switchAdminTab;
switchAdminTab = name => {
  const mine = name === 'orders';
  oldSwitch(mine ? 'requests' : name);
  ordersPanel.classList.toggle('hidden', !mine);
  tabBtn.className = TAB + (mine ? 'bg-[#d4af37] text-[#1a120b]' : 'text-stone-300');
  if (mine) {
    document.getElementById('admin-panel-requests').classList.add('hidden');
    const r = document.getElementById('admin-tab-btn-requests');
    r.className = TAB + 'text-stone-300';
  }
};
tabBtn.className = TAB + 'text-stone-300';

const BADGE = { new: 'bg-amber-900/50 text-amber-300', accepted: 'bg-sky-900/50 text-sky-300',
  done: 'bg-emerald-900/50 text-emerald-300', rejected: 'bg-red-950/60 text-red-300' };
function orderCard(o, parent, staff) {
  const box = node('div', '', parent, 'border border-[#44301f] rounded-2xl p-3 my-2 bg-[#1a120b]');
  const head = node('div', '', box, 'flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#44301f]');
  node('span', (staff ? tableLabel(o.table_no) : o.table_no ? 'ترابيزة ' + o.table_no : 'طلبك') + (staff ? ' · ' + nameOf(o.customer_id) : ''), head, 'font-black text-sm');
  node('span', STATUS[o.status] + (o.paid ? ' · مدفوع' : ''), head, 'text-xs font-black px-2.5 py-1 rounded-full ' + BADGE[o.status]);
  o.items.forEach(i => {
    const row = node('div', '', box, 'flex justify-between gap-2 text-sm font-bold py-0.5');
    node('span', i.name, row); node('span', '× ' + i.qty, row, 'text-[#d4af37]');
  });
  if (o.note) node('p', '📝 ' + o.note, box, 'text-xs text-stone-400 mt-1');
  node('p', o.total + ' EGP', box, 'mt-2 font-black text-[#f0cf65] ' + (o.status === 'rejected' ? 'line-through opacity-50' : ''));
  if (!staff) return;
  const set = st => () => act(async () => { await must(db.rpc('set_order_status', { oid: o.id, st })); await loadOrders(); });
  if (o.status === 'new') { node('button', 'قبول', box, BTN).onclick = set('accepted'); node('button', 'رفض', box, BTN).onclick = set('rejected'); }
  if (o.status === 'accepted') node('button', 'اتسلّم', box, BTN).onclick = set('done');
}
let payments = [], view = 'now';
const when = d => new Date(d).toLocaleString('ar-EG', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
function logCard(title, lines, foot) {
  const box = node('div', '', ordersPanel, 'border border-[#44301f] rounded-2xl p-3 my-2 bg-[#241910]');
  node('p', title, box, 'font-black text-sm');
  lines.forEach(i => node('p', i.qty + ' × ' + i.name, box, 'text-sm'));
  node('p', foot, box, 'text-xs font-bold text-stone-400 mt-1');
}
let regulars = {}, myRegular = null;
const tableLabel = n => n === 0 ? '⭐ زبون ثابت' : 'ترابيزة ' + n;
function drawStaff() {
  tabBtn.textContent = '🛎️ الطلبات (' + orderRows.filter(o => o.status === 'new').length + ')';
  ordersPanel.replaceChildren();
  const bar = node('div', '', ordersPanel, 'flex gap-2 flex-wrap');
  [['now', 'الحالية'], ['drinks', '☕ سجل المشروبات'], ['pay', '💵 سجل الدفع']].forEach(([k, label]) => {
    node('button', label, bar, 'px-3 py-2 rounded-xl text-xs font-black ' + (view === k ? 'bg-[#d4af37] text-[#1a120b]' : 'bg-[#2f2115] border border-[#44301f]'))
      .onclick = () => { view = k; drawStaff(); };
  });
  if (view === 'drinks') {
    if (!orderRows.length) node('p', 'السجل فاضي', ordersPanel, 'text-stone-400');
    orderRows.forEach(o => logCard(tableLabel(o.table_no) + ' · ' + nameOf(o.customer_id) + ' · ' + STATUS[o.status], o.items, when(o.created_at)));
    return;
  }
  if (view === 'pay') {
    if (!payments.length) node('p', 'مفيش مدفوعات لسه', ordersPanel, 'text-stone-400');
    payments.forEach(p => logCard(tableLabel(p.table_no) + ' · ' + p.name + ' · دفع ' + p.total + ' EGP', p.items,
      '✅ تم إنهاء الشيك: ' + when(p.paid_at) + ' · ' + (p.cashier === 'owner' ? 'المالك' : 'الكاشير') + (p.method ? ' · ' + p.method : '')));
    return;
  }
  node('h3', '💰 الحسابات المفتوحة', ordersPanel, 'font-black text-[#f0cf65]');
  const open = [...new Set(orderRows.map(o => o.customer_id))].filter(billOf);
  if (!open.length) node('p', 'مفيش حسابات مفتوحة', ordersPanel, 'text-stone-400');
  open.forEach(cid => {
    const table = orderRows.find(o => o.customer_id === cid && !o.paid).table_no;
    const box = node('div', nameOf(cid) + ' · ' + tableLabel(table) + ' · ' + billOf(cid) + ' EGP ', ordersPanel, 'border border-[#d4af37] rounded-2xl p-3 font-black');
    node('p', 'اختار طريقة الدفع:', box, 'text-xs text-stone-400 mt-2');
    ['كاش', 'إنستا باي', 'فودافون كاش', 'فيزا'].forEach(method => {
      node('button', method, box, BTN).onclick = () => confirm('تأكيد دفع ' + billOf(cid) + ' EGP ' + method + '؟') &&
        act(async () => { await must(db.rpc('pay_bill', { cid, method })); await loadOrders(); });
    });
  });
  node('h3', 'الطلبات', ordersPanel, 'font-black text-[#f0cf65] mt-3');
  orderRows.filter(o => !o.paid).forEach(o => orderCard(o, ordersPanel, true));
}

function draw() {
  if (isStaff()) { fab.classList.add('hidden'); panel.classList.add('hidden'); return drawStaff(); }
  const count = Object.values(cart).reduce((n, i) => n + i.qty, 0);
  const mine = orderRows.filter(o => !o.paid);
  const bill = mine.length ? billOf(mine[0].customer_id) : 0;
  fab.textContent = '🛒 طلبي (' + count + ')' + (bill ? ' · الحساب ' + bill : '');
  fab.classList.toggle('hidden', !(isCustomerRoute() && (count || mine.length)));
  panel.classList.toggle('hidden', !panelOpen);
  if (!panelOpen || document.activeElement === tableBox || document.activeElement === noteBox) return;
  sheet.replaceChildren();
  const top = node('div', '', sheet, 'flex items-center justify-between mb-3');
  node('h3', '🛒 طلبك', top, 'text-lg font-black text-[#f0cf65]');
  node('button', '✕', top, 'w-9 h-9 rounded-full bg-[#2f2115] border border-[#44301f] font-black').onclick = () => { panelOpen = false; draw(); };
  if (bill) {
    const b = node('div', '', sheet, 'flex justify-between items-center rounded-2xl border border-[#d4af37] bg-[#2f2115] p-3 mb-3');
    node('span', '💰 حسابك لحد دلوقتي', b, 'text-sm font-black');
    node('span', bill + ' EGP', b, 'text-lg font-black text-[#f0cf65]');
  }
  let total = 0;
  Object.entries(cart).forEach(([name, i]) => {
    total += i.price * i.qty;
    const row = node('div', '', sheet, 'flex items-center justify-between gap-2 py-2 border-b border-[#44301f]');
    node('span', name, row, 'text-sm font-bold');
    const q = node('div', '', row, 'flex items-center gap-2');
    const small = 'w-8 h-8 rounded-full bg-[#2f2115] border border-[#d4af37] text-[#f0cf65] font-black';
    node('button', '−', q, small).onclick = () => { if (--i.qty < 1) delete cart[name]; draw(); };
    node('span', String(i.qty), q, 'font-black w-5 text-center');
    node('button', '+', q, small).onclick = () => { i.qty = Math.min(20, i.qty + 1); draw(); };
  });
  if (count) {
    node('p', 'إجمالي الطلب: ' + total + ' EGP · الدفع عند الكاشير', sheet, 'text-sm font-black my-3');
    if (myRegular) sheet.append(noteBox); else sheet.append(tableBox, noteBox);
    node('button', 'إرسال الطلب ✈️', sheet, 'w-full mt-2 py-3 rounded-2xl bg-[#d4af37] text-[#1a120b] font-black').onclick = send;
  }
  if (!count && !mine.length) node('p', 'لسه ما طلبتش حاجة، اختار من المنيو ☕', sheet, 'text-center text-stone-400 py-6');
  if (mine.length) node('p', 'طلباتك', sheet, 'text-xs font-black text-stone-400 mt-4');
  mine.forEach(o => orderCard(o, sheet, false));
}
async function send() {
  const t = myRegular ? 0 : parseInt(tableBox.value, 10);
  if (!myRegular && !(t >= 1 && t <= 99)) return showToast('اكتب رقم الترابيزة', '⚠️');
  if (!await uid()) return showToast('سجّل كارتك الأول', '⚠️');
  await act(async () => {
    await must(db.rpc('place_order', { t, note: noteBox.value.trim(),
      cart: Object.entries(cart).map(([name, i]) => ({ name, qty: i.qty })) }));
    Object.keys(cart).forEach(k => delete cart[k]);
    noteBox.value = '';
    showToast('طلبك وصل للكاشير', '✅');
    await loadOrders();
  });
}
function beep() {
  audio = audio || new AudioContext();
  const o = audio.createOscillator(); o.connect(audio.destination); o.frequency.value = 880;
  o.start(); o.stop(audio.currentTime + 0.4);
}
document.addEventListener('click', () => { audio = audio || new AudioContext(); audio.resume(); });
async function loadOrders() {
  if (!await uid() || (!isCustomerRoute() && !isAdminUnlocked())) { orderRows = []; panelOpen = panelOpen && isCustomerRoute(); return draw(); }
  const { data, error } = await db.from('orders').select('*').order('id', { ascending: false }).limit(200);
  if (error) return console.warn(error.message);
  let paid = payments;
  if (isStaff()) paid = (await db.from('payments').select('*').order('id', { ascending: false }).limit(200)).data || payments;
  const changed = JSON.stringify([data, paid]) !== JSON.stringify([orderRows, payments]);
  payments = paid;
  orderRows = data;
  const newest = Math.max(0, ...data.filter(o => o.status === 'new').map(o => o.id));
  if (isStaff() && newest) beep();
  lastNew = Math.max(lastNew, newest);
  if (changed || !panelOpen) draw();
}
setInterval(() => { if (!document.hidden || isStaff()) loadOrders().catch(e => console.warn(e.message)); }, 4000);

// =========================================================================
// NEXT SCRIPT BLOCK
// =========================================================================

// CARD RECOVERY: phone + secret code
(() => {
  const make = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text || ''; e.className = cls || ''; return e; };
  const BTN2 = 'w-full mt-2 py-2.5 rounded-2xl bg-[#2f2115] border border-[#d4af37] text-[#f0cf65] font-black text-sm';
  const INPUT = 'w-full mt-2 p-2.5 rounded-xl bg-[#1a120b] border border-[#44301f] text-white text-center';
  const form = document.getElementById('cust-reg-name')?.closest('form');
  if (form) {
    const open = make('button', 'عندي كارت قبل كده', BTN2), box = make('div', '', 'hidden'),
      code = make('input', '', INPUT), go = make('button', 'رجّع كارتي', BTN2);
    open.type = go.type = 'button';
    code.placeholder = 'كود الاسترجاع (اكتب رقمك فوق)';
    open.onclick = () => box.classList.toggle('hidden');
    go.onclick = () => act(async () => {
      const p = normalizePhoneNumber(document.getElementById('cust-reg-phone').value);
      if (!p || !code.value.trim()) return showToast('اكتب الرقم والكود', '⚠️');
      if (!await uid()) {
        try { await must(db.auth.signInAnonymously({ options: { captchaToken: captchaToken('cust-reg-name') } })); }
        finally { captchaReset('cust-reg-name'); }
      }
      const done = await must(db.rpc('recover_card', { p, c: code.value }));
      showToast(done ? 'رجعنالك كارتك' : 'الرقم أو الكود غلط، أو المحاولات كتير', done ? '✅' : '❌');
    });
    box.append(code, go);
    form.append(open, box);
  }
  const card = document.getElementById('customer-card-box');
  const label = make('div', '', 'text-center text-sm font-black text-[#f0cf65] border border-dashed border-[#d4af37] rounded-2xl p-3');
  let shownFor = null;
  setInterval(async () => {
    if (!isCustomerRoute() || !card) return;
    const me = await uid();
    if (!me || me === shownFor) return;
    const { data } = await db.from('recovery').select('code').eq('customer_id', me).maybeSingle();
    if (!data) return;
    shownFor = me;
    label.textContent = '🔑 كود استرجاع كارتك: ' + data.code + ' (صوّر الشاشة واحتفظ بيه)';
    card.append(label);
  }, 3000);
  // staff page: a "codes" tab for the owner (the database refuses everyone else)
  const first = document.getElementById('admin-tab-btn-requests');
  if (!isCustomerRoute() && first) {
    const TAB = 'py-2.5 px-2.5 rounded-xl text-xs font-black transition ';
    const tab = make('button', '🔑 أكواد العملاء', TAB + 'text-stone-300 hidden');
    tab.id = 'admin-tab-btn-codes';
    first.parentElement.append(tab);
    const page = make('section', '', 'hidden space-y-2 text-right text-[#fdf6e3]');
    const search = make('input', '', INPUT), list = make('div');
    search.placeholder = 'دوّر بالاسم أو رقم الموبايل';
    page.append(make('p', 'اتأكد إن اللي قدامك هو صاحب الرقم قبل ما تديله الكود.', 'text-xs font-bold text-amber-300'), search, list);
    document.getElementById('admin-panel-requests').before(page);
    const draw = () => {
      list.replaceChildren();
      const q = search.value.trim().toLowerCase();
      const found = getCustomers().filter(c => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q));
      if (!found.length) list.append(make('p', 'مفيش عملاء', 'text-stone-400 text-center py-4'));
      found.forEach(c => {
        const row = make('div', '', 'flex items-center justify-between gap-2 bg-[#241910] border border-[#44301f] rounded-2xl p-3 my-2');
        const show = make('button', 'اظهر الكود', 'px-3 py-2 rounded-xl bg-[#d4af37] text-[#1a120b] font-black text-xs');
        show.onclick = () => act(async () => {
          const r = await must(db.from('recovery').select('code').eq('customer_id', c.id).maybeSingle());
          show.textContent = r ? r.code : 'مفيش كود';
        });
        row.append(make('span', c.name + ' · ' + c.phone, 'text-sm font-bold'), show);
        list.append(row);
      });
    };
    search.oninput = draw;
    const previous = switchAdminTab;
    switchAdminTab = name => {
      const mine = name === 'codes' && isOwnerSession();
      previous(mine || name === 'codes' ? 'requests' : name);
      page.classList.toggle('hidden', !mine);
      tab.className = TAB + (mine ? 'bg-[#d4af37] text-[#1a120b]' : 'text-stone-300') + (isOwnerSession() ? '' : ' hidden');
      if (mine) {
        document.getElementById('admin-panel-requests').classList.add('hidden');
        first.className = TAB + 'text-stone-300';
        draw();
      }
    };
    tab.onclick = () => switchAdminTab('codes');
    setInterval(() => {
      const owner = isAdminUnlocked() && isOwnerSession();
      tab.classList.toggle('hidden', !owner);
      if (!owner) page.classList.add('hidden');
    }, 1000);
  }
})();

// REGULARS: the owner pins phone + name; those customers order without a table number
(() => {
  if (isCustomerRoute()) {
    const check = async () => {
      if (!await uid()) return;
      const { data, error } = await db.rpc('my_regular');
      if (error || data === myRegular) return;
      myRegular = data;
      draw();
    };
    setInterval(() => check().catch(e => console.warn(e.message)), 15000);
    setTimeout(() => check().catch(() => {}), 1500);
    return;
  }
  const anchor = document.getElementById('recipe-cat-select')?.closest('.rounded-3xl');
  if (!anchor) return;
  const card = node('div', '', null, 'owner-only bg-[#241910] border border-[#44301f] rounded-3xl p-5 space-y-2 text-right');
  anchor.before(card);
  node('h2', '⭐ الزباين الثابتين', card, 'text-base font-black text-white');
  node('p', 'سجّل رقم الزبون واسمه. لما يطلب مش هيتسأل عن الترابيزة، والطلب يوصلك باسمه.', card, 'text-xs text-stone-400 font-bold');
  const INPUT = 'w-full bg-[#1a120b] border border-[#44301f] rounded-xl px-3 py-2.5 text-sm font-bold text-white';
  const phone = node('input', '', card, INPUT), label = node('input', '', card, INPUT);
  phone.type = 'tel'; phone.placeholder = 'رقم التليفون'; label.placeholder = 'الاسم (مثلاً: أبو ياسين)'; label.maxLength = 40;
  const save = node('button', 'تثبيت', card, BTN + ' w-full'), list = node('div', '', card);
  let last = '';
  const load = async () => {
    if (!isAdminUnlocked()) return;
    const { data } = await db.from('regulars').select('*').order('label');
    if (!data || JSON.stringify(data) === last) return;
    last = JSON.stringify(data);
    regulars = Object.fromEntries(data.map(r => [r.phone, r.label]));
    list.replaceChildren();
    data.forEach(r => {
      const row = node('div', '', list, 'flex items-center justify-between border-b border-[#44301f] py-1');
      node('span', r.label + ' · ' + r.phone, row, 'text-sm font-bold');
      node('button', 'إلغاء', row, BTN).onclick = () => act(async () => {
        await must(db.from('regulars').delete().eq('phone', r.phone)); await load();
      });
    });
    drawStaff();
  };
  save.onclick = () => {
    const number = normalizePhoneNumber(phone.value), name = label.value.trim().replace(/[<>&"'`\\]/g, '');
    if (!/^\+?[0-9]{6,15}$/.test(number) || !name) return showToast('اكتب الرقم والاسم', '⚠️');
    act(async () => {
      await must(db.from('regulars').upsert({ phone: number, label: name }));
      phone.value = label.value = '';
      await load();
    });
  };
  setInterval(() => load().catch(e => console.warn(e.message)), 4000);
  load().catch(() => {});
})();
