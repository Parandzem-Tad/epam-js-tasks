const BasePage = require('./base.page');
const header = require('./components/header.component');

class HomePage extends BasePage {
get header() {
return header;
}

open() {
    return super.open('/');
}
}

module.exports = new HomePage();