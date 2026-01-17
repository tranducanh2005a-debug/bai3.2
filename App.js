import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DATA = [
  {
    id: '1',
    title: 'Bước 1 Xác định nhu cầu khách hàng',
    content: 'Vũ Văn Hoàng sắp đến hạn lúc 01/08/2020 9:00',
    time: '20/08/2020, 06:00',
    icon: 'checkmark-circle',
  },
  {
    id: '2',
    title: 'Bạn có khách hàng mới',
    content: 'Chúc mừng bạn, bạn có khách hàng mới. Hãy nhanh chóng liên lạc ngay.',
    time: '20/08/2020, 06:00',
    icon: 'people',
  },
  {
    id: '3',
    title: 'Khách hàng được chia bị trùng',
    content: 'Rất tiếc, khách hàng được chia đã tồn tại trên hệ thống. Vui lòng chia sẻ khách hàng.',
    time: '20/08/2020, 06:00',
    icon: 'people',
  },
  {
    id: '4',
    title: 'Khách hàng được thêm bị trùng',
    content: 'Rất tiếc, khách hàng được thêm đã tồn tại trên hệ thống. Vui lòng thêm khách hàng.',
    time: '20/08/2020, 06:00',
    icon: 'people',
  },
  {
    id: '5',
    title: 'Công việc sắp đến hạn trong hôm nay',
    content: 'Bạn có 17 công việc sắp đến hạn hôm nay.',
    time: '20/08/2020, 06:00',
    icon: 'checkmark-circle',
  },
  {
    id: '6',
    title: 'Công việc đã quá hạn',
    content: 'Bạn có 17 công việc bị quá hạn. Hãy kiểm tra và lên kế hoạch hoàn thành công việc',
    time: '20/08/2020, 06:00',
    icon: 'checkmark-circle',
  },
];

const NotificationItem = ({ item }) => (
  <View style={styles.item}>
    <Ionicons name={item.icon} size={26} color="#2F5BEA" style={styles.icon} />
    <View style={styles.textContainer}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.content}>{item.content}</Text>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  </View>
);

const TabItem = ({ icon, label, active }) => (
  <View style={styles.tabItem}>
    <Ionicons
      name={icon}
      size={22}
      color={active ? '#2F5BEA' : '#999'}
    />
    <Text style={[styles.tabLabel, active && { color: '#2F5BEA' }]}>
      {label}
    </Text>
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Thông báo</Text>

      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NotificationItem item={item} />}
        contentContainerStyle={{ paddingBottom: 90 }}
      />

      {/* ===== Bottom Tab ===== */}
      <View style={styles.bottomTab}>
        <TabItem icon="home-outline" label="Trang chủ" />
        <TabItem icon="search-outline" label="Khám phá" />

        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={30} color="#fff" />
        </TouchableOpacity>

        <TabItem icon="notifications" label="Thông báo" active />
        <TabItem icon="person-outline" label="Tài khoản" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 12,
  },

  item: {
    flexDirection: 'row',
    backgroundColor: '#EAF2FF',
    padding: 12,
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 8,
  },

  icon: {
    marginRight: 10,
    marginTop: 4,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontWeight: 'bold',
    fontSize: 14,
  },

  content: {
    fontSize: 13,
    marginTop: 2,
  },

  time: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },

  /* ===== Bottom tab ===== */
  bottomTab: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },

  tabItem: {
    alignItems: 'center',
  },

  tabLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },

  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2F5BEA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
});
