var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import "./DeleteLessonButton.js";
let LessonBar = class LessonBar extends LitElement {
    constructor() {
        super(...arguments);
        this.lesson = { name: "", id: 0, groupname: "" };
    }
    static { this.styles = [
        css `
                li {
                    border: 1px black solid;
                    border-radius: 2px;
                    padding: 7px 7px 7px 30px;
                    list-style: none;
                    display: flex;
                    align-items: center;

                    &:hover {
                        background-color: rgb(172, 244, 244);
                    }
                }

                a.lesson {
                    text-decoration: none;
                    color: black;
                    font-size: 1.5rem;
                    margin-right: auto;
                    flex: 1;
                }

                a.icon {

                    img {
                        width: 30px;
                        height: 30px;
                        margin-right: 20px;
                        cursor: pointer;

                        &:hover {
                            background-color: rgb(255, 149, 0);
                        }
                    }
                }
        `
    ]; }
    render() {
        return html `
            <li>
                <a class="lesson" href="/lessons/${this.lesson.id}">${this.lesson.name}</a>
                <a class="icon" href="./createlesson/${this.lesson.id}"><img src="/edit.png" alt=""></a>
                <deletelesson-button href="/lessons/${this.lesson.id}" data-lessonname="${this.lesson.name}"></deletelesson-button>
            </li>
        `;
    }
};
__decorate([
    property({ type: Object })
], LessonBar.prototype, "lesson", void 0);
LessonBar = __decorate([
    customElement("lesson-bar")
], LessonBar);
export { LessonBar };
//# sourceMappingURL=LessonBar.js.map