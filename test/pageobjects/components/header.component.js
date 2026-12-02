class HeaderComponent{
    get logo(){
        return $('a.header__logo-link');
    }

    get searchIcon(){
        return $('button.header-search__button');
    }

    get searchInput(){
        return $('#new_form_search');
    }

    get findButton(){
        return $('//button[contains(@class,"custom-search-button")]');
    }

    get careersLink(){
        return $('a.top-navigation__item-link[href="/careers"]');
    }

    get aboutLink(){
        return $('a.top-navigation__item-link[href="/about"]');
    }

   get langButton() {
    return $('button.location-selector__button');
}

get langPanel() {
    return $('nav.location-selector__panel');
}

async searchFor(text) {
    await this.searchIcon.click();
    await this.searchInput.waitForDisplayed({ timeout: 5000 });
    await this.searchInput.setValue(text);
    await this.findButton.click();
}

async openLanguageMenu() {
    await this.langButton.waitForClickable({ timeout: 5000 });
    await this.langButton.click();
}
}

module.exports = new HeaderComponent();
