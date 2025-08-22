import React from 'react'
import { Text } from 'react-native'

const LightSmallText = ({children }:{children?:React.ReactNode|null}) => {
  return (
    <Text className='text-sm text-light-200'>{children}</Text>
  )
}

export default LightSmallText