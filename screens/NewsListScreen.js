import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

import { NEWS_DATA } from '../data/newData'

const newsData = NEWS_DATA || [];

const NewsListScreen = ({navigation}) => {

  const renderNews = ({item}) => {
    return (
      <TouchableOpacity onPress={()=>{
        navigation.navigate("NewsDetail", {news: item})
      }}>
        <View style={styles.news}>
          <Text style={styles.newsTitle}>{item.title}</Text>
          <View style={styles.newsMeta}>
            <Text style={styles.newsSource}>{item.source}</Text>
            <Text style={styles.newsPubDate}>{item.pubDate}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  };

  const listSeparator = () => {
    return (
      <View style={{height: 1, backgroundColor: "#ccc", marginTop: 10}}/>
    )
  }

  const listHeader = () => {
    return <Text>{newsData.length}개의 뉴스</Text>
  }

  const listFooter = () => {
    return <Text>© 2026 MSAI News. 🏢📰</Text>
  }

  const listEmpty = () => {
    return <Text>뉴스가 없습니다.</Text>
  }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={newsData}
        renderItem={renderNews}
        keyExtractor={(item)=>item.id}
        contentContainerStyle={{gap: 20}}
        ItemSeparatorComponent={listSeparator}
        ListHeaderComponent={newsData.length && listHeader}
        ListFooterComponent={newsData.length && listFooter}
        ListEmptyComponent={listEmpty}
        />
    </View>
  )
}

export default NewsListScreen

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f5f5f5",
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    marginBottom: 5,
    fontWeight: "600",
    color: "#333",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginBottom: 10,
  },
  list: {
    marginBottom: 50,
  },
  newsMeta: {
    flexDirection: "row",
  },
  newsTitle: {
    fontSize: 16,
    marginBottom: 5,
  },
  newsSource: {
    fontSize: 14,
    color: "#777",
    marginRight: 10,
  },
  newsPubDate: {
    fontSize: 14,
    color: "#777",
  },
});
