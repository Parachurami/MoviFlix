import { Text, TouchableOpacity, Image, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '@/constants/icons'

const MovieCard = ({id, poster_path, title, vote_average, release_date}:Movie) => {
  return (
    <Link href={`/movie/${id}`} asChild>
        <TouchableOpacity className='w-[30%]'>
            <Image
            source={
                {
                    uri:poster_path?
                    `https://image.tmdb.org/t/p/w500${poster_path}`:
                    'https://placehold.co/600x400/1a1a1a/ffffff.png'
                }
            }
            className='w-full h-52 rounded-lg'
            resizeMode='cover'
            />
            <Text numberOfLines={1} className='text-sm font-bold text-white'>{title}</Text>
            <View className='flex-row items-center content-start gap-x-1'>
                <Image source={icons.star} className='size-5'/>
                <Text className='text-sm font-bold text-white'>{Math.round(vote_average/2)}</Text>
            </View>
            <Text className='text-xs text-light-300 font-bold mt-1'>{release_date.split('-')[0]}</Text>
        </TouchableOpacity>
    </Link>
  )
}

export default MovieCard