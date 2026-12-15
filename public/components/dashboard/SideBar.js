var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
let SideBar = class SideBar extends LitElement {
    constructor() {
        super(...arguments);
        this.classData = [];
    }
    static { this.styles = [
        css `
            :host{
                 aside{
                    display:flex;
                    flex-direction:column;
                    border:1px black solid;
                    padding:5px;
                    background-color:#cdcde1;
                    height:100%;

                    label{
                        margin-bottom:5px;
                    }

                    select{
                        margin-bottom:30px;
                    }
                }
            }
        `
    ]; }
    render() {
        return html `
            <aside>
                <label for="changeClass">Change classes</label>
                <select id="changeClass" @change=${this.changeClassHandler}>
                    ${this.classChangeSelectTemplate(this.classData)}
                </select>

                <label id="addClass">Create a new class</label>
                <button id="addClass" >Create a class</button>
            </aside>
        `;
    }
    classChangeSelectTemplate(classInfo) {
        return classInfo.map(info => {
            if (info.isCurrentClass)
                return html `<option selected>${info.name}</option>`;
            else
                return html `<option value=${info.id}>${info.name}</option>`;
        });
    }
    async changeClassHandler(e) {
        const select = e.currentTarget;
        const options = {
            detail: { value: select.value, action: "classChanged" },
            bubbles: true,
            composed: true
        };
        this.dispatchEvent(new CustomEvent('stateChanged', options));
    }
};
__decorate([
    property({ type: Array })
], SideBar.prototype, "classData", void 0);
SideBar = __decorate([
    customElement("side-bar")
], SideBar);
export { SideBar };
//# sourceMappingURL=SideBar.js.map