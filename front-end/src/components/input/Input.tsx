import React from 'react'

interface Props {
    type: string,
    name: string,
    placeholder?: string,
    label: string,
    optional: boolean,
    callBack: Function
}

class Input extends React.Component<Props, any> {

    render(): React.ReactNode {
        return (
            <div>
                <label style={{color: 'white', marginBottom: '8px'}} htmlFor={this.props.name} className={'block'}>{this.props.label}{!this.props.optional ? <span className="text-red-600">*</span> : null}</label>
                <input
                    type={this.props.type}
                    id={this.props.name}
                    placeholder={this.props.placeholder}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                    onChange={e=>this.props.callBack(e,this.props.name)}
                />
            </div>
        );
    }
}

export default Input
