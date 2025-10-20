import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams} from 'react-router';
import NewsCard from '../components/NewsCard';

const CategoryNews = () => {
    const { id } = useParams();
    const allNews = useLoaderData();
    const [categoryNews, setCategoryNews] = useState([]);
    // console.log(data)
    useEffect(() => {
        if (id == '0') {
            setCategoryNews(allNews);
            return;
        } else if (id == '1') {
            const filterCategoriesNews = allNews.filter(news => news.others.is_today_pick == true);
            setCategoryNews(filterCategoriesNews);
            return
        } else {
            const filterCategoriesNews = allNews.filter(news => news.category_id == id);
            setCategoryNews(filterCategoriesNews);
            return;
        }

    }, [allNews, id])

    return (
        <div>
            <h3 className='font-bold text-lg my-3'>Total <span className='text-secondary'>{categoryNews.length}</span> News Found </h3>
            <div className='grid grid-cols-1 gap-5'>
                {
                    categoryNews.map(news=><NewsCard key={news.id} news={news}></NewsCard>)
                }
            </div>
        </div>
    );
};

export default CategoryNews;