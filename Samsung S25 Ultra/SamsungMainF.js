// LanguageAndCountry
const GalaxyStorageButton256 = document.querySelector('.GalaxyStorageButton256')
const GalaxyStorageButton512 = document.querySelector('.GalaxyStorageButton512')
const headerLanguage = document.querySelector('.headerLanguage')
const headerLanguageTextP = document.querySelector('.headerLanguageTextP')
const optionsUzbRussP = document.querySelector('.optionsUzb/RussP')
const   n  = document.querySelector('.optionsAng/EngP')
const options = document.querySelector('.options')
const headerContinue = document.querySelector('.headerContinue')
const headerX = document.querySelector('.headerX')
const LanguageAndCountry = document.querySelector('.LanguageAndCountry')
// LanguageAndCountry

// SamsungNavigationPanel
const SamsungNavigationPanelSearch = document.querySelector('.SamsungNavigationPanelSearch')
//  SamsungNavigationPanel

//  GalaxyUltraColors
const TitaniumBlue = document.querySelector('.TitaniumBlue')
const TitaniumBlack = document.querySelector('.TitaniumBlack')
const TitaniumGray = document.querySelector('.TitaniumGray')
const TitaniumTetxBlue = document.querySelector('.TitaniumTetxBlue')
const TitaniumTextBlack = document.querySelector('.TitaniumTextBlack')
const TitaniumTextGray = document.querySelector('.TitaniumTextGray')
const TitaniumBlueMainBorder = document.querySelector('.TitaniumBlueMainBorder')
const TitaniumBlackMainBorder = document.querySelector('.TitaniumBlackMainBorder')
const TitaniumGrayMainBorder = document.querySelector('.TitaniumGrayMainBorder')
//  GalaxyUltraColors

// GalaxyUltraModelStorage
const SamsungUltraPickColor = document.querySelector('.SamsungUltraPickColor')
const SamsungUltraPickColor2 = document.querySelector('.SamsungUltraPickColor2')
const Storage512 = document.querySelector('.Storage512')
const ColorStorage = document.querySelector('.ColorStorage')
// GalaxyUltraModelStorage

// WhatIsInBox
const WhatIsInBoxButtonWhereBuy = document.querySelector('.WhatIsInBoxButtonWhereBuy')
const WhatIsInTheBoxImg = document.querySelector('.WhatIsInTheBoxImg')
// WhatIsInBox

// KeyOppurtunitesVersusModelRealSize
const KeyOppurtunitesVersusModelRealSize = document.querySelector('.KeyOppurtunitesVersusModelRealSize')
const KeyOppurtinites = document.querySelector('.KeyOppurtinites')
const KeyOppurtinitesTextH2 = document.querySelector('.KeyOppurtinitesTextH2')
const KeyOppurtinitesMainDivFlex = document.querySelector('.KeyOppurtinitesMainDivFlex')
const VersusModel = document.querySelector('.VersusModel')
const VersusModelMainDiv = document.querySelector('.VersusModelMainDiv')
const FindWhatYouAreLooking = document.querySelector('.FindWhatYouAreLooking')
const WatchRealSize = document.querySelector('.WatchRealSize')
const WatchRealSizeTextH2 = document.querySelector('.WatchRealSizeTextH2')
const SamsungUltraSizeInch = document.querySelector('.SamsungUltraSizeInch')
const VersusModelTextH2 = document.querySelector('.VersusModelTextH2')
const Ultra256 = document.querySelector('.Ultra256')
const Ultra512 = document.querySelector('.Ultra512')
const Usual128 = document.querySelector('.Usual128')
const Usual256 = document.querySelector('.Usual256')
// KeyOppurtunitesVersusModelRealSize

// WhatIsInBoxButtonWhereBuyMain
const WhatIsInBoxButtonWhereBuyMain = document.querySelector('.WhatIsInBoxButtonWhereBuyMain')
const WhatIsInBoxButtonWhereBuyWindow = document.querySelector('.WhatIsInBoxButtonWhereBuyWindow')
const WhatIsInBoxContainer = document.querySelector('.WhatIsInBoxContainer')
const OnlineShop = document.querySelector('.OnlineShop')
const OnlineShopH5 = OnlineShop.querySelector('h5')
const OfflineShop = document.querySelector('.OfflineShop')
const OfflineMaps = document.querySelector('.OfflineMaps')
const OfflineShopH5 = OfflineShop.querySelector('h5')
const CloseWindow = document.querySelector('.CloseWindow')
// WhatIsInBoxButtonWhereBuyMain

// NavigationPanelBG 

const MenuLines = document.querySelector('.MenuLines')
const NavigationPanelBG = document.querySelector('.NavigationPanelBG')
const NavigationSideBarW = document.querySelector('.NavigationSideBarW')
const SideBarCloseButton = document.querySelector('.SideBarCloseButton')
const CurrrentPageSideBarH2 = document.querySelector('.CurrrentPageSideBarH2')
const GalaxyModelButton = document.querySelector('.GalaxyModelButton')

// NavigationPanelBG

GalaxyStorageButton256.onclick = () => {
    if (true) {
        GalaxyStorageButton256.style.border = '2px solid black'
        GalaxyStorageButton512.style.border = '1px solid rgb(199, 199, 199)'
        Storage512.innerHTML = '256 ГБ'
    }
}

GalaxyStorageButton512.onclick = () => {
    if (true) {
        GalaxyStorageButton512.style.border = '2px solid black'
        GalaxyStorageButton256.style.border = '1px solid rgb(199, 199, 199)'
        Storage512.innerHTML = '512 ГБ'
    }
}

headerLanguage.onclick = () => {
    options.style.display = 'grid'
    
    document.body.onclick = (e) => {
        if (!options.contains(e.target) && !headerLanguage.contains(e.target)) {
            options.style.display = 'none';
        }
    }
}

headerContinue.onclick = () => {
    if (headerLanguageTextP.textContent === 'Выберите язык') {
        headerLanguageTextP.style.color = 'red'
    } else {
        LanguageAndCountry.style.display = 'none'
    }
}

headerX.onclick = () => {
    LanguageAndCountry.style.display = 'none'
}

SamsungNavigationPanelSearch.onclick = () => {
    SamsungNavigationPanelSearch.style.border = '0.5px solid #f8f8f8'
}

TitaniumBlue.onclick = () => {
    TitaniumBlueMainBorder.style.display = 'block'
    TitaniumBlackMainBorder.style.display = 'none'
    TitaniumGrayMainBorder.style.display = 'none'
    SamsungUltraPickColor.src = PickColors[0]
    SamsungUltraPickColor2.src = PickColors[0]
    WhatIsInTheBoxImg.src = WhatsintheboxColors[0]
    ColorStorage.innerHTML = 'Титановый синий'
}

TitaniumBlack.onclick = () => {
    TitaniumBlackMainBorder.style.display = 'block'
    TitaniumBlueMainBorder.style.display = 'none'
    TitaniumGrayMainBorder.style.display = 'none'
    SamsungUltraPickColor.src = PickColors[1]
    SamsungUltraPickColor2.src = PickColors[1]
    WhatIsInTheBoxImg.src = WhatsintheboxColors[1]
    ColorStorage.innerHTML = 'Титановый черный'
}

TitaniumGray.onclick = () => {
    TitaniumGrayMainBorder.style.display = 'block'
    TitaniumBlueMainBorder.style.display = 'none'
    TitaniumBlackMainBorder.style.display = 'none'
    SamsungUltraPickColor.src = PickColors[2]
    SamsungUltraPickColor2.src = PickColors[2]
    WhatIsInTheBoxImg.src = WhatsintheboxColors[2]
    ColorStorage.innerHTML = 'Титановый серый'
}

const PickColors = [
    './photos/Pick Color Blue.jpg',
    './photos/Pick Color Black.jpg',
    './photos/Pick Color Gray.jpg'
]

const WhatsintheboxColors = [
    './photos/WhatsintheboxBlue.jpg',
    './photos/WhatsintheboxBlack.jpg',
    './photos/WhatsintheboxGray.jpg'
]

KeyOppurtinitesTextH2.onclick = () => {
    if (KeyOppurtinitesMainDivFlex.style.display === 'none' || KeyOppurtinitesMainDivFlex.style.display === '') {
        KeyOppurtinitesMainDivFlex.style.display = 'block'
        KeyOppurtinitesMainDivFlex.style.display = 'flex'
    } else {
        KeyOppurtinitesMainDivFlex.style.display = 'none'
    }
}

VersusModelTextH2.onclick = () => {
    if (VersusModelMainDiv.style.display === 'none' || VersusModelMainDiv.style.display === '') {
        VersusModelMainDiv.style.display = 'block'
        VersusModelMainDiv.style.display = 'flex'
        FindWhatYouAreLooking.style.display = 'block'
    } else {
        VersusModelMainDiv.style.display = 'none'
        FindWhatYouAreLooking.style.display = 'none'
    }
}

WatchRealSizeTextH2.onclick = () => {
    if (SamsungUltraSizeInch.style.display === 'none' || SamsungUltraSizeInch.style.display === '') {
        SamsungUltraSizeInch.style.display = 'block'
    } else {
        SamsungUltraSizeInch.style.display = 'none'
    }
}

function reference() {
    if (Ultra256) {
        Ultra256.onclick = () => {
            Ultra256.style.border = '2px dotted black'
            Ultra512.style.border = 'none'
        }
    }

    if (Ultra512) {
        Ultra512.onclick = () => {
            Ultra512.style.border = '2px dotted black'
            Ultra256.style.border = 'none'
        }
    }

    if (Usual128) {
        Usual128.onclick = () => {
            Usual128.style.border = '2px dotted black'
            Usual256.style.border = 'none'
        }
    }

    if (Usual256) {
        Usual256.onclick = () => {
            Usual256.style.border = '2px dotted black'
            Usual128.style.border = 'none'
        }
    }
}

reference()

const MainStores = [
    {
        name: 'Credit Asia',
        logo: 'CreditAsia',
        link: 'https://castore.uz/product/smartfon-samsung-galaxy-s25-ultra-5g-sm-s928b-ds-512gb-titanium-gray/'
    },
    {
        name: 'Texnomart',
        logo: 'Texnomart',
        link: 'https://texnomart.uz/ru/product/detail/358175/'
    },
    {
        name: 'Ideastore',
        logo: 'IdeaStore',
        link: 'https://idea.uz/product/10868-smartfon-samsung-galaxy-s25-ultra-12-512-titanium-gray'
    },
    {
        name: 'Radius',
        logo: 'Radius', 
        link: 'https://radius.uz/product/64365-smartfon-samsung-galaxy-s25-ultra-5g-12512gb-titanium-gray-seryi'
    },
    {
        name: 'Olcha.uz',
        logo: 'OlchaUz', 
        link: 'https://olcha.uz/uz/product/view/samsung-galaxy-s25-ultra-12512-gb-titanium-gray'
    },
    {
        name: 'Mediapark',
        logo: 'Mediapark',
        link: 'https://mediapark.uz/products/view/smartfon-samsung-galaxy-s25-ultra-12-512-titanium-gray-28523'
    }
];

MainStores.forEach(store => {
    const card = document.createElement('div')
    card.className = 'card'
    card.innerHTML = `
    <h2 class="card-title">${store.logo}</h2>
    <div class="card-footer">
        <span>${store.name}</span>
        <a href="${store.link}" target="_blank" class="availability">В НАЛИЧИИ ></a>
    </div>
    `;
    WhatIsInBoxContainer.appendChild(card)
})

if (OnlineShop) {
    OnlineShop.onclick = () => {
        OnlineShop.style.borderBottom = '2px solid #2436A6'
        OnlineShopH5.style.color = '#2436A6'
        OnlineShopH5.style.transition = '0.5s'
        OfflineShop.style.borderBottom = 'none'
        OfflineShopH5.style.color = 'black'
        WhatIsInBoxContainer.style.display = 'grid'
        OfflineMaps.style.display = 'none'
    }
}

if (OfflineShop) {
    OfflineShop.onclick = () => {
        OfflineShop.style.borderBottom = '2px solid #2436A6'
        OfflineShopH5.style.color = '#2436A6'
        OfflineShopH5.style.transition = '0.5s'
        OnlineShop.style.borderBottom = 'none'
        OnlineShopH5.style.color = 'black'
        WhatIsInBoxContainer.style.display = 'none'
        OfflineMaps.style.display = 'block'
        OfflineMaps.style.display = 'flex'
    }
}

WhatIsInBoxButtonWhereBuy.onclick = () => {
    if (WhatIsInBoxButtonWhereBuyMain.style.display === 'none' || WhatIsInBoxButtonWhereBuyMain.style.display === '') {
        WhatIsInBoxButtonWhereBuyMain.style.display = 'block'
        WhatIsInBoxButtonWhereBuyMain.style.display = 'flex'
        WhatIsInBoxButtonWhereBuyWindow.style.visibility = 'visible'
    } else {
        WhatIsInBoxButtonWhereBuyMain.style.display = 'none'
        WhatIsInBoxButtonWhereBuyWindow.style.visibility = 'hidden'
    }
}

CloseWindow.onclick = () => {
    WhatIsInBoxButtonWhereBuyMain.style.display = 'none'
}

if (MenuLines) {
    MenuLines.onclick = (e) => {
        e.stopPropagation()
        NavigationSideBarW.classList.add('active')
        NavigationPanelBG.classList.add('active')
        NavigationPanelBG.style.display = 'flex'
        NavigationPanelBG.style.justifyContent = 'right'
        NavigationPanelBG.style.alignItems = 'center'
    }
}

if (NavigationPanelBG) {
    NavigationPanelBG.onclick = (e) => {
        if (e.target === NavigationPanelBG) {
            NavigationPanelBG.classList.remove('active')
            NavigationSideBarW.classList.remove('active')
        }
    }
}

SideBarCloseButton.onclick = () => {
    NavigationPanelBG.classList.remove('active')
    NavigationSideBarW.classList.remove('active')
}

