import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/Colors';
import { useState } from 'react';

const { width } = Dimensions.get('window');

// Danh sách danh mục
const categories = [
  { id: 'all', name: 'Tất cả', icon: 'grid' as const },
  { id: 'sport', name: 'Thể thao', icon: 'bicycle' as const },
  { id: 'mountain', name: 'Địa hình', icon: 'mountain' as const },
  { id: 'kids', name: 'Trẻ em', icon: 'happy' as const },
  { id: 'accessory', name: 'Phụ kiện', icon: 'basket' as const },
];

// Danh sách sản phẩm
const products = [
  {
    id: '1',
    name: 'Xe đạp đua Roadbike',
    price: '12.990.000đ',
    originalPrice: '15.990.000đ',
    image: 'https://via.placeholder.com/300x200',
    category: 'sport',
    rating: 4.8,
    reviews: 128,
    discount: 20
  },
  {
    id: '2',
    name: 'Xe đạp địa hình MTB',
    price: '8.500.000đ',
    originalPrice: '10.000.000đ',
    image: 'https://via.placeholder.com/300x200',
    category: 'mountain',
    rating: 4.5,
    reviews: 89,
    discount: 15
  },
  {
    id: '3',
    name: 'Xe đạp trẻ em',
    price: '3.990.000đ',
    originalPrice: '4.500.000đ',
    image: 'https://via.placeholder.com/300x200',
    category: 'kids',
    rating: 4.7,
    reviews: 64,
    discount: 12
  },
  {
    id: '4',
    name: 'Mũ bảo hiểm',
    price: '450.000đ',
    originalPrice: '600.000đ',
    image: 'https://via.placeholder.com/300x200',
    category: 'accessory',
    rating: 4.9,
    reviews: 203,
    discount: 25
  },
  {
    id: '5',
    name: 'Xe đạp đua cao cấp',
    price: '25.990.000đ',
    originalPrice: '29.990.000đ',
    image: 'https://via.placeholder.com/300x200',
    category: 'sport',
    rating: 4.9,
    reviews: 42,
    discount: 15
  },
  {
    id: '6',
    name: 'Bộ đồ xe đạp',
    price: '1.200.000đ',
    originalPrice: '1.500.000đ',
    image: 'https://via.placeholder.com/300x200',
    category: 'accessory',
    rating: 4.6,
    reviews: 78,
    discount: 20
  }
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Lọc sản phẩm theo danh mục
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory);

  // Render mỗi item sản phẩm
  const renderProduct = ({ item }) => (
    <View style={[styles.productCard, { backgroundColor: colors.card }]}>
      {item.discount > 0 && (
        <View style={styles.productBadge}>
          <Text style={styles.badgeText}>-{item.discount}%</Text>
        </View>
      )}
      <Image
        source={{ uri: item.image }}
        style={styles.productImage}
        resizeMode="contain"
      />
      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: colors.text }]} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.productPrice}>{item.price}</Text>
          <Text style={styles.originalPrice}>{item.originalPrice}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={[styles.ratingText, { color: colors.text }]}>
            {item.rating} ({item.reviews})
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.addToCartButton, { backgroundColor: colors.tint }]}
          onPress={() => console.log('Thêm vào giỏ:', item.name)}
        >
          <Ionicons name="cart" size={16} color="#FFF" />
          <Text style={styles.addToCartText}>Thêm vào giỏ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="location-outline" size={24} color={colors.text} />
            <Text style={[styles.locationText, { color: colors.text }]}>Giao đến: 123 Đường ABC</Text>
            <Ionicons name="chevron-down" size={16} color={colors.text} />
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <TouchableOpacity style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <Text style={styles.searchText}>Tìm kiếm sản phẩm...</Text>
        </TouchableOpacity>

        {/* Banner chính */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/1200x400' }}
            style={styles.mainBanner}
            resizeMode="cover"
          />
        </View>

        {/* Danh mục */}
        <View style={[styles.section, { backgroundColor: colors.background }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Danh mục</Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.tint }]}>Xem tất cả</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryItem,
                  selectedCategory === category.id && styles.selectedCategoryItem,
                  { borderColor: colors.tint }
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: `${colors.tint}20` }]}>
                  <Ionicons
                    name={category.icon}
                    size={24}
                    color={selectedCategory === category.id ? colors.tint : colors.text}
                  />
                </View>
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: selectedCategory === category.id ? colors.tint : colors.text,
                      fontWeight: selectedCategory === category.id ? 'bold' : 'normal'
                    }
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Sản phẩm */}
        <View style={[styles.section, { backgroundColor: colors.background }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {selectedCategory === 'all' ? 'Tất cả sản phẩm' :
                categories.find(c => c.id === selectedCategory)?.name}
            </Text>
          </View>

          <FlatList
            data={filteredProducts}
            renderItem={renderProduct}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={styles.productsContainer}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 8,
    marginRight: 4,
    fontSize: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 16,
    paddingHorizontal: 15,
    height: 45,
    borderRadius: 8,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchText: {
    color: '#666',
    fontSize: 14,
  },
  bannerContainer: {
    height: 150,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  mainBanner: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  section: {
    padding: 16,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAll: {
    fontSize: 14,
  },
  categoriesContainer: {
    paddingVertical: 8,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
    width: 70,
    paddingBottom: 8,
  },
  selectedCategoryItem: {
    borderBottomWidth: 2,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    textAlign: 'center',
  },
  productsContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  productCard: {
    width: '48%',
    marginBottom: 16,
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF3B30',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 1,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  productImage: {
    width: '100%',
    height: 120,
    marginBottom: 12,
    resizeMode: 'contain',
  },
  productInfo: {
    paddingHorizontal: 4,
  },
  productName: {
    fontSize: 14,
    marginBottom: 6,
    height: 40,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF3B30',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    marginLeft: 4,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 4,
  },
  addToCartText: {
    color: '#FFF',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  promotionBanner: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    height: 150,
  },
  promotionContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  promotionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  promotionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
    opacity: 0.8,
  },
  shopNowButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
  },
  shopNowText: {
    color: '#FFF',
    fontWeight: '500',
  },
  promotionImage: {
    width: 150,
    height: '100%',
  },
});