import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/Colors';

const profileImage = 'https://via.placeholder.com/150';

const menuItems = [
    { id: 'orders', icon: 'cart-outline', title: 'Đơn hàng của tôi' },
    { id: 'address', icon: 'location-outline', title: 'Địa chỉ' },
    { id: 'payment', icon: 'card-outline', title: 'Phương thức thanh toán' },
    { id: 'vouchers', icon: 'pricetag-outline', title: 'Mã giảm giá' },
    { id: 'settings', icon: 'settings-outline', title: 'Cài đặt' },
    { id: 'help', icon: 'help-circle-outline', title: 'Trợ giúp' },
    { id: 'about', icon: 'information-circle-outline', title: 'Về chúng tôi' },
];

export default function AccountScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const isLoggedIn = true; // Thay đổi thành false nếu chưa đăng nhập

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {isLoggedIn ? (
                <>
                    <View style={[styles.profileHeader, { backgroundColor: colors.card }]}>
                        <View style={styles.profileInfo}>
                            <Image source={{ uri: profileImage }} style={styles.avatar} />
                            <View>
                                <Text style={[styles.userName, { color: colors.text }]}>Nguyễn Văn A</Text>
                                <Text style={[styles.userEmail, { color: colors.text, opacity: 0.7 }]}>nguyenvana@example.com</Text>
                            </View>
                        </View>
                    </View>

                    <ScrollView style={styles.menuContainer}>
                        {menuItems.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={[styles.menuItem, { borderBottomColor: colors.border }]}
                            >
                                <View style={styles.menuItemLeft}>
                                    <Ionicons
                                        name={item.icon as any}
                                        size={24}
                                        color={colors.tint}
                                        style={styles.menuIcon}
                                    />
                                    <Text style={[styles.menuText, { color: colors.text }]}>{item.title}</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={colors.text} />
                            </TouchableOpacity>
                        ))}

                        <TouchableOpacity style={[styles.logoutButton, { borderColor: colors.tint }]}>
                            <Text style={[styles.logoutText, { color: colors.tint }]}>Đăng xuất</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </>
            ) : (
                <View style={styles.loginContainer}>
                    <Ionicons name="person-circle-outline" size={80} color={colors.tint} />
                    <Text style={[styles.loginTitle, { color: colors.text }]}>Đăng nhập tài khoản</Text>
                    <Text style={[styles.loginSubtitle, { color: colors.text }]}>
                        Đăng nhập để xem thông tin tài khoản, đơn hàng và nhiều ưu đãi khác
                    </Text>
                    <TouchableOpacity
                        style={[styles.loginButton, { backgroundColor: colors.tint }]}
                        onPress={() => console.log('Navigate to Login')}
                    >
                        <Text style={styles.loginButtonText}>Đăng nhập / Đăng ký</Text>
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
    profileHeader: {
        padding: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        elevation: 2,
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginRight: 16,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
    },
    menuContainer: {
        flex: 1,
        padding: 16,
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIcon: {
        marginRight: 16,
        width: 24,
        textAlign: 'center',
    },
    menuText: {
        fontSize: 16,
    },
    logoutButton: {
        marginTop: 32,
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        alignItems: 'center',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    loginContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    loginTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 8,
        textAlign: 'center',
    },
    loginSubtitle: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 24,
        opacity: 0.7,
    },
    loginButton: {
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 8,
    },
    loginButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});