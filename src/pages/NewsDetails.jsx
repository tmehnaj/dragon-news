import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import NewsDetailsCard from '../components/NewsDetailsCard';
import RightAside from '../components/homelayout/RightAside';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
    const data = useLoaderData();
    const {id} = useParams();
    const [news,setNews] = useState();

    useEffect(()=>{
        const newsData = data.find(singleNews=> singleNews.id == id);
        // console.log('newsdata',newsData);
        setNews(newsData);
    },[data,id])
    // console.log(data);
    return (
        <div>
            <header>
                <Header></Header>
            </header>
            <main className='container mx-auto grid grid-cols-12 gap-5'>
                <section className='col-span-9'>
                    <NewsDetailsCard news={news}></NewsDetailsCard>
                </section>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default NewsDetails;