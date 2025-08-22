import LightSmallText from '@/components/LightSmallText'
import { icons } from '@/constants/icons'
import { app_urls } from '@/constants/urls'
import useFetch from '@/hooks/useFetch'
import { fetchMovieDetails } from '@/services/api'
import { router, useLocalSearchParams } from 'expo-router'
import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'


const MovieInfo = ({label, value}:MovieInfoProps) =>(
  <View className='flex-col items-start justify-center mt-5'>
    <Text className='text-light-200 text-sm font-normal'>{label}</Text>
    <Text className='text-light-100 text-sm font-bold'>{value || 'N/A'}</Text>
  </View>
)


const MovieDetail = () => {
  const {id} = useLocalSearchParams()
  const {data:movie, loading, error} = useFetch(()=>fetchMovieDetails(id as string))
  const runtime = movie?.runtime;
  const duration = () =>{
    let literal = {
      hr:['hr','hrs'],
      min:['min','mins']
    }
    if(runtime){
      const hours = parseInt((runtime/60).toString()[0]);
      const minutes = runtime%60;

      const hourString = hours > 1 ? `${hours+literal.hr[1]}` : `${hours+literal.hr[0]}`
      const minuteString = minutes > 1 ? `${minutes+literal.min[1]}` : `${minutes+literal.min[0]}`

      return `${hourString} ${minuteString}`
    }else{
      return 'unavailable'
    }
  }
  return (
    <View className='flex-1 bg-primary'>
      <ScrollView
      contentContainerStyle={{
        paddingBottom:80
      }}
      >
        <View>  
          <Image
          source={{
            uri:`${app_urls.poster_image}${movie?.poster_path}`
          }}
          className='w-full h-[550px]'
          resizeMode='stretch'
          />
        </View>
        <View className="flex-col justify-center mt-5 items-start px-5">
          <Text className='text-white font-bold text-xl'>{movie?.title}</Text>
          <View className='mt-2 flex-row items-center gap-x-1'>
            <LightSmallText>{movie?.release_date.split('-')[0]}</LightSmallText>
            <LightSmallText>{duration()}</LightSmallText>
          </View>
          <View className='flex-row gap-x-1 items-center bg-dark-100 px-2 py-1 rounded-md mt-2'>
            <Image
            source={icons.star}
            className='size-4'
            />
            <Text className='font-bold text-white text-sm'>{Math.round(movie?.vote_average!)/2}</Text>
            <LightSmallText>({(movie?.vote_count!/1000).toFixed(1)}k votes)</LightSmallText>
          </View>
          <MovieInfo label='Overview' value={movie?.overview}/>
          <MovieInfo label='Genres' value={
            movie?.genres.map((g) => g.name).join(' - ') ||'N/A'
          }/>
          <View className='flex flex-row justify-between w-1/2'>
            <MovieInfo label='Budget' value={`$$${movie?.budget!/1_000_000} million`}/>
            <MovieInfo label='Revenue' value={`$$${(Math.round(movie?.revenue!)/1_000_000).toFixed(0)} million`}/>
          </View>
          <MovieInfo label='Production Companies' value={movie?.production_companies.map((c) => c.name).join(' - ')}/>
        </View>
      </ScrollView>
      <TouchableOpacity onPress={router.back} className='absolute bottom-5 left-0 right-0 mx-5 py-3.5 bg-accent rounded-lg flex flex-row items-center justify-center gap-2'>
        <Image
        source={icons.arrow}
        className='size-5 rotate-180'
        tintColor={'#ffffff'}
        />
        <Text className='font-semibold text-white text-sm'>Go Back</Text>
      </TouchableOpacity>
    </View>
  )
}

export default MovieDetail