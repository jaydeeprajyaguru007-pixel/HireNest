import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { INDUSTRIES } from '@/utils/jobOptions';

export const jobCategories = INDUSTRIES;

export const CategoryCaraousel = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    };

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-4">
            <div className="text-center mb-5">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                    Explore by role
                </h2>
            </div>
            <div className="px-8 sm:px-12">
                <Carousel className="w-full max-w-4xl mx-auto">
                    <CarouselContent className="-ml-2">
                        {jobCategories.map((cat, ind) => (
                            <CarouselItem key={ind} className="pl-2 basis-auto">
                                <button
                                    type="button"
                                    onClick={() => searchJobHandler(cat)}
                                    className="px-4 py-2 text-sm font-medium rounded-full bg-white border border-slate-200 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-all shadow-xs whitespace-nowrap cursor-pointer"
                                >
                                    {cat}
                                </button>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300" />
                    <CarouselNext className="border-slate-200 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300" />
                </Carousel>
            </div>
        </section>
    );
};
