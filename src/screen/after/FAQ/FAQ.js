import { FlatList ,View} from 'react-native';
import React from 'react';
import Background from '../../../components/Background';
import BackBotton from '../../../components/BackBotton';
import FaqCom from './FaqCom';

export default function FAQ() {
const faqData=[
    {
        header:"What is Wave?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"How to use app?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"Can i create my own account?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"How to find events?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"How to change event location?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"How to create id?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"Refund",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    {
        header:"Organizer id?",
        title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    },
    // {
    //     header:"Can i create my own account?",
    //     title:"Wave is a financial service app that allows you to manage your finances seamlessly."
    // },
]

    return (
        <Background circle blurRadius={10}>
            <BackBotton text={"FAQ"} />
            <FlatList
            data={faqData}
            showsVerticalScrollIndicator={false}
            renderItem={({item})=>{
                return(<FaqCom {...item}/>)
            }}
            ListFooterComponent={<View style={{height:30}}/>}
            ListHeaderComponent={<View style={{height:20}}/>}
            />
        </Background>
    );
}