import React, { Component } from 'react';

interface DropdownProps {
    options: string[];
    onSelect: (option: string) => void;
    label: string,
    value:string
}

interface DropdownState {
    isOpen: boolean;
    selectedOption: string | null;
}

class FormDropdown extends Component<DropdownProps, DropdownState> {
    constructor(props: DropdownProps) {
        super(props);
        this.state = {
            isOpen: false,
            selectedOption: props.value || null,
        };
    }

    handleSelect = (option: string) => {
        this.setState((prevState) => ({
            isOpen: !prevState.isOpen,
            selectedOption: option,
        }));
        this.props.onSelect(option);
    };

    componentDidUpdate(prevProps: DropdownProps) {
        if (prevProps.value !== this.props.value) {
          this.setState({
            selectedOption: this.props.value || null,
          });
        }
      }

    render() {
        const { options, label } = this.props;
        const { isOpen, selectedOption } = this.state;

        return (
            <div className="relative text-left mt-3">
                <div>
                    <label className="block text-white text-sm font-medium mb-2">
                        {label}
                        <span className="text-red-400 ml-1">*</span>
                    </label>
                    <button
                        style={{height:'46px', width:'310px'}}
                        type="button"
                        onClick={() => this.setState((prevState) => ({ isOpen: !prevState.isOpen }))}
                        className={`
                relative w-full cursor-pointer rounded-xl border-0 py-3 px-4 text-left 
                text-gray-300 bg-gray-600/80 backdrop-blur-sm transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-gray-400 focus:bg-gray-500/80
                hover:bg-gray-500/80 active:scale-[0.98]
                ${isOpen
                            ? 'bg-gray-500/80 shadow-lg ring-1 ring-gray-400'
                            : ''
                        }
            `}
                    >
            <span className="block truncate text-sm font-medium text-gray-300 placeholder:text-gray-500">
                {selectedOption || 'Select'}
            </span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                <svg
                    className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                    />
                </svg>
            </span>
                    </button>
                </div>

                {isOpen && (
                    <div className="absolute z-10 mt-2 w-full rounded-xl bg-gray-700/95 backdrop-blur-sm shadow-xl ring-1 ring-gray-600 transition-all duration-200">
                        <div className="py-2 max-h-60 overflow-auto">
                            {options.map((option, index) => (
                                <button
                                    key={option}
                                    onClick={() => this.handleSelect(option)}
                                    className="group relative w-full px-4 py-3 text-left text-sm font-medium text-gray-300 hover:bg-gray-600/80 hover:text-white transition-all duration-150 focus:outline-none focus:bg-gray-600/80 active:bg-gray-500/80"
                                >
                                    <span className="block truncate">{option}</span>
                                    {selectedOption === option && (
                                        <span className="absolute inset-y-0 right-0 flex items-center pr-4">
                                <svg className="h-5 w-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                </svg>
                            </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

export default FormDropdown;
