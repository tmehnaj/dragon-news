import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoryPromise = fetch("/categories.json").then(res => res.json());
const CategoriesList = () => {
    const categories = use(categoryPromise);
    // console.log('categories,', categories);
    return (
        <div>
            <h3 className='font-bold text-lg my-3'>Categories ({categories.length})</h3>
            <div id='category-list' className='grid grid-cols-1 gap-1 '>
                {
                    categories.map(category => <NavLink
                        className='py-2 px-8 w-full bg-base-100 hover:bg-base-200 border-0 rounded-xs font-semibold text-accent hover:text-primary'
                        key={category.id}
                        to={`/category/${category.id}`}>
                        {category.name}
                    </NavLink>)
                }
            </div>
        </div>
    );
};

export default CategoriesList;