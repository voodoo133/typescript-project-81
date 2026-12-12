import { FormParams, FieldParams } from "./types.js";
import Tag from "./tag.js";

class Form {

    private innerHtml = '';

    public constructor(private template: Record<string, string>, private params: FormParams) { }

    public input(fieldName: string, fieldParams?: FieldParams) {
        if (!this.template[fieldName]) {
            throw new Error(`Field '${fieldName}' does not exist in the template.`);
        }

        const tag = (fieldParams && fieldParams.as) ? 'textarea' : 'input';

        this.innerHtml += this.getFieldHtml(tag, fieldName, this.template[fieldName], fieldParams);
    }

    public submit(value: string = "Save") {
        this.innerHtml += new Tag('input', { type: 'submit', value });
    }

    public toString() {
        return new Tag("form", { method: this.params.method ?? 'post', action: this.params.url ?? '#' }, this.innerHtml).toString();
    }

    private getFieldHtml(tag: string, name: string, value: string, fieldParams?: FieldParams) {
        let html = this.getLabelHtml(name, name.at(0)?.toUpperCase() + name.slice(1));

        switch (tag) {
            case 'textarea':
                html += this.getTextareaHtml(name, value, fieldParams);

                break;

            case 'input':
            default:
                html += this.getInputHtml(name, value, fieldParams);

                break;
        }

        return html;
    }

    private getLabelHtml(forAttr: string, value: string) {
        return new Tag('label', { for: forAttr }, value).toString();
    }

    private getInputHtml(name: string, value: string, fieldParams?: FieldParams) {
        const attrs: Record<string, string> = { name, type: 'text', value, ...this.getFieldAttrs(fieldParams) };

        return new Tag('input', attrs).toString();
    }

    private getTextareaHtml(name: string, value: string, fieldParams?: FieldParams) {
        const attrs: Record<string, string> = { cols: "20", rows: "40", name, ...this.getFieldAttrs(fieldParams) };

        return new Tag('textarea', attrs, value).toString();
    }

    private getFieldAttrs(fieldParams?: FieldParams): Record<string, string> {
        let elemAttrs: Record<string, string> = {};

        if (!fieldParams) return elemAttrs;

        elemAttrs = Object.fromEntries(
            Object.entries(fieldParams).filter(([key]) => key !== 'as').map(([key, value]) => [key, value.toString()])
        );

        return elemAttrs;
    }
}

export default Form;