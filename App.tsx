import { View } from '@/components/Themed'
import React from 'react'

function App() {
  return (
    <View className="flex-1 justify-center items-center">
      <View className="bg-blue-500 p-4 rounded-lg">
        <View className="bg-white p-2 rounded">
          <View className="text-center text-black">Hello, NativeWind!</View>
        </View>
      </View>
    </View>
  )
}

export default App