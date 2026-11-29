var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { LitElement, html, css, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import "./LessonBar.js";
let GroupList = class GroupList extends LitElement {
    static { this.styles = [
        css `
            :host {
                /* display: flex;
                flex-direction: column; */
                display:flex;
                flex-direction: column;
                width: 80vw;
                padding:0;

                p {
                    font-size: 1.4rem;
                    text-decoration: underline;
                    cursor: pointer;
                    text-align: center;
                    margin-top: 15px;

                    &:hover {
                        color: red;
                    }
                }

                ul {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    width: 80vw;
                    padding:0;
                }
            }
        `
    ]; }
    groupListTemplate(groupName, lessonData) {
        return html `
            <p>${groupName}</p>
            <ul>
                ${lessonData.map(lesson => {
            return html `<lesson-bar .lesson=${lesson}></lesson-bar>`;
        })}
            </ul>
        `;
    }
    render() {
        const groupedLists = [];
        for (const group in this.lessonStore) {
            if (group === "nogroup")
                continue;
            const groupList = this.groupListTemplate(group, this.lessonStore[group]);
            groupedLists.push(groupList);
        }
        return html `
            <ul>
                ${groupedLists.length ? groupedLists : nothing}
            </ul>    
        `;
    }
    onGroupListClicked() {
    }
};
__decorate([
    property({ type: Object })
], GroupList.prototype, "lessonStore", void 0);
GroupList = __decorate([
    customElement("group-list")
], GroupList);
export { GroupList };
//# sourceMappingURL=GroupList.js.map