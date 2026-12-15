import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js"
import type { ClassInfo } from "../types.ts";
import { ifDefined } from "lit/directives/if-defined.js";

@customElement("side-bar")
export class SideBar extends LitElement {
    static styles = [
        css`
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
    ];

    @property({ type: Array })
    classData: ClassInfo[] = []

    render() {
        return html`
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

    private classChangeSelectTemplate(classInfo: ClassInfo[]) {
        return classInfo.map(info => {
            if (info.isCurrentClass) return html`<option selected>${info.name}</option>`
            else return html`<option value=${info.id}>${info.name}</option>`
        })
    }

    private async changeClassHandler(e: Event) {
        const select = e.currentTarget as HTMLSelectElement

        const options: CustomEventInit = {
            detail: {value:select.value, action:"classChanged"},
            bubbles: true,
            composed: true
        }

        this.dispatchEvent(new CustomEvent('stateChanged', options))
    }

}

declare global {
    interface HTMLElementTagNameMap {
        "side-bar": SideBar;
    }
}
