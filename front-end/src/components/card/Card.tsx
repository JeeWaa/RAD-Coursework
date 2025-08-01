import React from "react";

interface Props {
    title?: string;
    count?: number|string;
}

class Card extends React.Component<Props, any> {
    render(): React.ReactElement<any, string | React.JSXElementConstructor<any>> | string | number | Iterable<React.ReactNode> | React.ReactPortal | boolean | any | null | undefined {
        return (
            <div
                style={{color: 'white', height: '200px', width: '394px', backgroundColor: '#1f2937'}}
                className={'w-[250px] h-[110px] p-5 border-solid border-2'}>
                <p
                    style={{fontSize: '60px', fontWeight: 'bold'}}
                    className={'my-5 text-center text-xl mt-8'}>{this.props.count}</p>
                <h1 className={'text-xl font-bold text-center mt-10'}>{this.props.title}</h1>
            </div>
        );
    }
}

export default Card;
