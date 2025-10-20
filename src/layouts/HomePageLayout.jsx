import React, { useContext } from 'react';
import Header from '../components/Header';
import { Outlet, useNavigation } from 'react-router';
import LatestNews from '../components/LatestNews';
import Navbar from '../components/Navbar';
import LeftAside from '../components/homelayout/LeftAside';
import RightAside from '../components/homelayout/RightAside';
import { AuthContext } from '../context/auth_context/AuthContext';
import Loader from '../components/Loader';

const HomePageLayout = () => {
    const {loader} = useContext(AuthContext);
    const {state} = useNavigation();
    if(loader){
        return <Loader></Loader>;
    }
    return (
        <div>
            <header>
                <Header></Header>
                <section className='container mx-auto'>
                    <LatestNews></LatestNews>
                </section>
                <nav className='container mx-auto my-3'>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className='container mx-auto my-3 grid grid-cols-12 gap-5 '>
                <aside className='col-span-3 sticky top-2 h-fit'>
                    <LeftAside></LeftAside>
                </aside>
                <section className='main col-span-6'>
                    { state == 'loading' ? <Loader></Loader> : <Outlet></Outlet>}
                </section>
                <aside className='col-span-3 sticky top-2 h-fit'>
                    <RightAside></RightAside>
                </aside>
            </main>

        </div>
    );
};

export default HomePageLayout;