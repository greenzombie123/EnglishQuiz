var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
let GroupListItem = class GroupListItem extends LitElement {
    static { this.styles = [
        css `
            :host {
                display: block;
            }
        `
    ]; }
    render() {
        return html `
            <p>${this.groupname}</p>
            <ul>
                ${this.lessons?.map(lesson => { html ``; })}
            </ul>
        `;
    }
};
__decorate([
    property()
], GroupListItem.prototype, "groupname", void 0);
__decorate([
    property({ type: Array })
], GroupListItem.prototype, "lessons", void 0);
GroupListItem = __decorate([
    customElement("grouplist-item")
], GroupListItem);
export { GroupListItem };
//# sourceMappingURL=GroupListItem.js.map