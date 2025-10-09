import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/Colors';

const { width } = Dimensions.get('window');

// Dữ liệu mẫu giỏ hàng
const cartItems = [
    {
        id: '1',
        name: 'Xe đạp đua Roadbike',
        price: '12.990.000đ',
        image: 'https://via.placeholder.com/300x200',
        quantity: 1,
        inStock: true
    },
    {
        id: '2',
        name: 'Mũ bảo hiểm',
        price: '450.000đ',
        image: 'https://via.placeholder.com/300x200',
        quantity: 2,
        inStock: true
    }
];

export default function CartScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = parseInt(item.price.replace(/\./g, ''));
            return total + (price * item.quantity);
        }, 0).toLocaleString('vi-VN') + 'đ';
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Giỏ hàng</Text>
            </View>

            <ScrollView style={styles.scrollView}>
                {cartItems.length === 0 ? (
                    <View style={styles.emptyCart}>
                        <Ionicons name="cart-outline" size={80} color={colors.tabIconDefault} />
                        <Text style={[styles.emptyCartText, { color: colors.text }]}>Giỏ hàng trống</Text>
                        <Text style={[styles.emptyCartSubtext, { color: colors.text }]}>Hãy thêm sản phẩm vào giỏ hàng của bạn</Text>
                    </View>
                ) : (
                    <>
                        {cartItems.map((item) => (
                            <View key={item.id} style={[styles.cartItem, { backgroundColor: colors.card }]}>
                                <Image source={{ uri: item.image }} style={styles.cartItemImage} />
                                <View style={styles.cartItemDetails}>
                                    <Text style={[styles.cartItemName, { color: colors.text }]}>{item.name}</Text>
                                    <Text style={styles.cartItemPrice}>{item.price}</Text>
                                    {!item.inStock && (
                                        <Text style={styles.outOfStock}>Hết hàng</Text>
                                    )}
                                    <View style={styles.quantityContainer}>
                                        <TouchableOpacity style={styles.quantityButton}>
                                            <Ionicons name="remove" size={20} color={colors.text} />
                                        </TouchableOpacity>
                                        <Text style={[styles.quantity, { color: colors.text }]}>{item.quantity}</Text>
                                        <TouchableOpacity style={styles.quantityButton}>
                                            <Ionicons name="add" size={20} color={colors.text} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <TouchableOpacity style={styles.removeButton}>
                                    <Ionicons name="trash-outline" size={24} color="#FF3B30" />
                                </TouchableOpacity>
                            </View>
                        ))}

                        <View style={[styles.summary, { backgroundColor: colors.card }]}>
                            <View style={styles.summaryRow}>
                                <Text style={[styles.summaryText, { color: colors.text }]}>Tạm tính</Text>
                                <Text style={[styles.summaryAmount, { color: colors.text }]}>13.890.000đ</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={[styles.summaryText, { color: colors.text }]}>Phí vận chuyển</Text>
                                <Text style={[styles.summaryAmount, { color: colors.text }]}>30.000đ</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={[styles.summaryRow, styles.totalRow]}>
                                <Text style={styles.totalText}>Tổng cộng</Text>
                                <Text style={styles.totalAmount}>13.920.000đ</Text>
                            </View>
                        </View>
                    </>
                )}
            </ScrollView>

            {cartItems.length > 0 && (
                <View style={[styles.checkoutContainer, { backgroundColor: colors.card }]}>
                    <View style={styles.totalContainer}>
                        <Text style={[styles.totalLabel, { color: colors.text }]}>Tổng tiền:</Text>
                        <Text style={[styles.totalPrice, { color: colors.tint }]}>13.920.000đ</Text>
                    </View>
                    <TouchableOpacity
                        style={[styles.checkoutButton, { backgroundColor: colors.tint }]}
                        disabled={cartItems.some(item => !item.inStock)}
                    >
                        <Text style={styles.checkoutButtonText}>Tiến hành thanh toán</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    scrollView: {
        flex: 1,
        padding: 16,
    },
    emptyCart: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyCartText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 8,
    },
    emptyCartSubtext: {
        fontSize: 14,
        opacity: 0.7,
        textAlign: 'center',
    },
    cartItem: {
        flexDirection: 'row',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        alignItems: 'center',
    },
    cartItemImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 12,
    },
    cartItemDetails: {
        flex: 1,
    },
    cartItemName: {
        fontSize: 16,
        marginBottom: 4,
    },
    cartItemPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FF3B30',
        marginBottom: 8,
    },
    outOfStock: {
        color: '#FF3B30',
        fontSize: 12,
        marginBottom: 8,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 20,
        padding: 4,
        alignSelf: 'flex-start',
    },
    quantityButton: {
        padding: 4,
    },
    quantity: {
        marginHorizontal: 12,
        fontSize: 16,
    },
    removeButton: {
        padding: 8,
    },
    summary: {
        padding: 16,
        borderRadius: 8,
        marginTop: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    totalRow: {
        marginTop: 8,
    },
    summaryText: {
        fontSize: 14,
    },
    summaryAmount: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    totalText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    totalAmount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FF3B30',
    },
    divider: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 8,
    },
    checkoutContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    totalContainer: {
        flex: 1,
    },
    totalLabel: {
        fontSize: 14,
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    checkoutButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        marginLeft: 16,
    },
    checkoutButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});