import React from 'react';
import { useLoaderData } from 'react-router';
import AllReviewsCard from '../AllReviewsCard/AllReviewsCard';

const AllReviews = () => {
   const allReviewsData = useLoaderData();
   console.log (allReviewsData)
    return (
        <div>
            <h1 className='text-3xl font-semibold text-center text-white'> Reviews All Food</h1>
            <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 w-11/12 mx-auto md:gap-2'>
         {
            allReviewsData.map(review=> <AllReviewsCard key={review._id} review={review}></AllReviewsCard>)
         }
        </div>
        </div>
    );
};

export default AllReviews;