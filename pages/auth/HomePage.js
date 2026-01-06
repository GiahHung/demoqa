import { BasePage } from "../BasePage";
class HomePage extends BasePage {
    constructor(page){
        super(page);
        this.elementCard = "//h5[text()='Elements']";
        this.alertCard = "//h5[text()='Alerts, Frame & Windows']";
         this.interactionCard = "//h5[text()='Interactions']";
         this.widgetsCard = "//h5[text()='Widgets']";
    }
    async navigateToElementsSection(){
        await this.clickElement(this.elementCard);
    }
    async navigateToAlertSection(){
        await this.clickElement(this.alertCard);
    }
     async navigateToInteractionSection(){
        await this.clickElement(this.interactionCard);
    }
     async navigateToWidgetsSection(){
        await this.clickElement(this.widgetsCard);
    }
}
module.exports = {HomePage};