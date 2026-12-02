class BasePage {
    open(path ='/'){
        return browser.url(path);
    }

    get mainContent(){
        return $('main');
    }
}

module.exports= BasePage;