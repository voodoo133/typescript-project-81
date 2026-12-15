import { FormParams, FieldParams } from "./types.js";
import Tag from "./tag.js";

class Form {
    private innerHtml = '';
    private notAttrParams =  [ 'as', 'label', 'labelHtml' ];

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
        return new Tag("form", { action: this.params.url ?? '#', method: this.params.method ?? 'post' }, this.innerHtml).toString();
    }

    private getFieldHtml(tag: string, name: string, value: string, fieldParams?: FieldParams) {
        let html = this.getLabelHtml(name, fieldParams);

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

    private getLabelHtml(name: string, fieldParams?: FieldParams) {
        let value = fieldParams?.label as string;
        if (!value) value = this.capitalizeFirstLetter(name);

        const labelHtml = fieldParams?.labelHtml as Record<string, string | number>;
        const attrs: Record<string, string> = { for: name, ...this.getFieldAttrs(labelHtml) };

        return new Tag('label', attrs, value).toString();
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
            Object.entries(fieldParams).filter(([key]) => !this.notAttrParams.includes(key)).map(([key, value]) => [key, value.toString()])
        );

        return elemAttrs;
    }

    private capitalizeFirstLetter(str: string) {
        return str.at(0)?.toUpperCase() + str.slice(1);
    }
}

export default Form;