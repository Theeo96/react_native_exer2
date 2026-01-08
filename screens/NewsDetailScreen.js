import { StyleSheet, Text, View, Image, ScrollView } from 'react-native'
import React from 'react'

const NewsDetailScreen = ({navigation, route}) => {
  const {news} = route.params;
  // console.log(news)

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.news_title}>뉴스</Text>
      </View>
      <ScrollView showsHorizontalScrollIndicator={false}>
        <View>
          <Text>{news.title}</Text>
          <View>
            <Text>{news.source}</Text>
            <Text>{news.pubDate}</Text>
          </View>
        </View>
        <Image
          source={{uri: news.imageUrl}}
          style={{alignSelf: "center", width: 300, height: 300}}/>
        <Text style={{fontSize: 20}}>{news.description}</Text>
        <Text>{news.link}</Text>
      </ScrollView>
    </View>
  )
}

export default NewsDetailScreen

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    flex: 1,
    justifyContent: "center"
  },
  news_title: {
    marginLeft: 10,
    fontSize: 30
  }
});