import React, { Component } from 'react';

//prop type for the dropdown component
interface DropdownProps {
    options: string[];
    onSelect: (option: string) => void;
    color: string,
    value:string
}

//state type for the dropdown component
interface DropdownState {
    isOpen: boolean;
    selectedOption: string | null;

}

class Dropdown extends Component<DropdownProps, DropdownState> {
    //Constructor to initialize the component's state
    constructor(props: DropdownProps) {
        super(props);
        this.state = {
            isOpen: false, //false==closed & true==open
            selectedOption: props.value || null,
        };
    }
    // function to handle the selection of an option

    handleSelect = (option: string) => {
        let color: string;
        if (option === 'Active') {
            color = 'text-green-500';
        } else if (option === 'Non-Active') {
            color = 'text-red-500';
        } else {
            color = 'text-gray-500';
        }
        // Update the component's state with the selected option and color
        this.setState((prevState) => ({
            isOpen: !prevState.isOpen,
            selectedOption: option,
            color,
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
        const { options, color } = this.props;
        const { isOpen, selectedOption } = this.state;

        return (
            <div className="relative inline-block text-left mt-6">
                <div>
                    <button
                        style={{height: '46px', width: '310px'}}
                        type="button"
                        onClick={() => this.setState((prevState) => ({ isOpen: !prevState.isOpen }))}
                        className={`
                inline-flex justify-center items-center w-full rounded-2xl border-0
                shadow-lg px-6 py-4 text-base font-medium transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-800
                ${isOpen
                            ? 'bg-slate-600 text-slate-300 shadow-xl transform scale-[1.02]'
                            : 'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-slate-300'
                        }
                ${color || ''}
            `}
                    >
            <span className="mr-3 text-slate-400">
                {selectedOption || 'Select'}
            </span>
                        <svg
                            className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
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
                    </button>
                </div>

                {isOpen && (
                    <div className="absolute right-0 mt-3 w-[180px] rounded-2xl bg-slate-700 shadow-2xl ring-1 ring-slate-600 ring-opacity-80 z-50 transform transition-all duration-300 animate-in slide-in-from-top-2 fade-in-0">
                        <div className="py-2">
                            {options.map((option, index) => (
                                <button
                                    key={option}
                                    onClick={() => this.handleSelect(option)}
                                    className="group w-full px-5 py-3 text-base text-slate-300 hover:bg-slate-600 hover:text-white text-left transition-all duration-200 focus:outline-none focus:bg-slate-600 focus:text-white first:rounded-t-2xl last:rounded-b-2xl relative overflow-hidden"
                                >
                                    <span className="relative z-10">{option}</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                                    {selectedOption === option && (
                                        <span className="absolute inset-y-0 right-0 flex items-center pr-4">
                                <div className="h-2 w-2 rounded-full bg-blue-400"></div>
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
export default Dropdown;
