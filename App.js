import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
  Alert,
  TextInput,
  useWindowDimensions,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

const Stack = createNativeStackNavigator();

/* =========================================================
   MINERAÇÃO YPIRANGA — DADOS DA EMPRESA
   ========================================================= */

const COMPANY = {
  name: "Mineração Ypiranga",

  // WhatsApp comercial
  whatsapp: "554434473610",

  // Telefone fixo
  phone: "3447-3610",

  // Será preenchido após a mudança
  address: "",

  email: "",

  website: "",
};

/* =========================================================
   CORES DA INTERFACE
   ========================================================= */

const COLORS = {
  background: "#080B0D",
  surface: "#111619",
  surfaceLight: "#181E21",
  primary: "#D9A441",
  primaryDark: "#A97820",
  text: "#F5F5F2",
  muted: "#9EA7A9",
  border: "#283034",
  white: "#FFFFFF",
  whatsapp: "#25D366",
};

/* =========================================================
   PRODUTOS
   ========================================================= */

const PRODUCTS = [
  {
    id: "1",
    name: "Areia",
    category: "AREIA",
    description:
      "Material para aplicações na construção civil. Consulte a disponibilidade e o tipo disponível.",
    image:
      "https://images.unsplash.com/photo-1581093458791-9d42e3c0c1e0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "2",
    name: "Brita",
    category: "BRITA",
    description:
      "Agregado para diferentes aplicações da construção civil. Consulte os tipos disponíveis.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "3",
    name: "Calcário",
    category: "CALCÁRIO",
    description:
      "Material mineral destinado a diferentes aplicações. Consulte especificações e disponibilidade.",
    image:
      "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "4",
    name: "Pedra",
    category: "PEDRA",
    description:
      "Material pétreo para diferentes necessidades. Consulte os tipos disponíveis.",
    image:
      "https://images.unsplash.com/photo-1590644365607-1c5a0c7e4e5e?auto=format&fit=crop&w=1200&q=80",
  },
];

/* =========================================================
   WHATSAPP
   ========================================================= */

function createWhatsAppMessage(product) {
  if (product) {
    return `Olá! Gostaria de consultar o preço e a disponibilidade de ${product.name} na ${COMPANY.name}.`;
  }

  return `Olá! Gostaria de falar com a ${COMPANY.name}.`;
}

async function openWhatsApp(product = null) {
  if (!COMPANY.whatsapp) {
    Alert.alert(
      "WhatsApp não configurado",
      "O número comercial ainda não foi configurado."
    );
    return;
  }

  const message = encodeURIComponent(createWhatsAppMessage(product));

  const url = `https://wa.me/${COMPANY.whatsapp}?text=${message}`;

  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      "Erro",
      "Não foi possível abrir o WhatsApp neste dispositivo."
    );
  }
}

/* =========================================================
   TELEFONE
   ========================================================= */

async function callCompany() {
  if (!COMPANY.phone) {
    Alert.alert("Telefone não configurado");
    return;
  }

  try {
    await Linking.openURL(`tel:${COMPANY.phone}`);
  } catch {
    Alert.alert(
      "Erro",
      "Não foi possível iniciar a ligação neste dispositivo."
    );
  }
}

/* =========================================================
   HEADER
   ========================================================= */

function Header({ navigation }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.logoArea}
        onPress={() => navigation.navigate("Home")}
      >
        <View style={styles.logoSymbol}>
          <Ionicons name="triangle" size={17} color="#080B0D" />
        </View>

        <View>
          <Text style={styles.logoSmall}>MINERAÇÃO</Text>
          <Text style={styles.logoLarge}>YPIRANGA</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => navigation.navigate("Menu")}
      >
        <Ionicons
          name="menu-outline"
          size={30}
          color={COLORS.text}
        />
      </TouchableOpacity>
    </View>
  );
}

/* =========================================================
   HOME
   ========================================================= */

function HomeScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const tablet = width >= 700;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <Header navigation={navigation} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, tablet && styles.heroTablet]}>
          <View style={styles.heroDark} />

          <View style={styles.heroContent}>
            <Text style={styles.eyebrow}>
              MINERAÇÃO YPIRANGA
            </Text>

            <Text style={styles.heroTitle}>
              Força que vem{"\n"}
              <Text style={styles.gold}>da terra.</Text>
            </Text>

            <Text style={styles.heroDescription}>
              Areia, brita, calcário, pedra e materiais para
              construção.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Produtos")}
            >
              <Text style={styles.primaryButtonText}>
                VER MATERIAIS
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color={COLORS.background}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.eyebrow}>CATÁLOGO</Text>
            <Text style={styles.sectionTitle}>
              Nossos materiais
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate("Produtos")}
          >
            <Ionicons
              name="arrow-forward-circle-outline"
              size={31}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productsHorizontal}
        >
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              navigation={navigation}
            />
          ))}
        </ScrollView>

        <View style={styles.whatsappSection}>
          <View style={styles.whatsappIcon}>
            <Ionicons
              name="logo-whatsapp"
              size={30}
              color={COLORS.whatsapp}
            />
          </View>

          <Text style={styles.quoteTitle}>
            Consulte o preço atualizado
          </Text>

          <Text style={styles.quoteDescription}>
            Os valores podem variar. Fale diretamente com nossa
            equipe pelo WhatsApp para consultar preço e
            disponibilidade.
          </Text>

          <TouchableOpacity
            style={styles.whatsappButton}
            onPress={() => openWhatsApp()}
          >
            <Ionicons
              name="logo-whatsapp"
              size={19}
              color="#07100A"
            />

            <Text style={styles.whatsappButtonText}>
              FALAR NO WHATSAPP
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.aboutSection}>
          <Text style={styles.eyebrow}>A EMPRESA</Text>

          <Text style={styles.sectionTitle}>
            Quem Somos
          </Text>

          <Text style={styles.bodyText}>
            Conheça a Mineração Ypiranga e nossa atuação no
            segmento de materiais minerais e para construção.
          </Text>

          <TouchableOpacity
            style={styles.outlineButton}
            onPress={() => navigation.navigate("QuemSomos")}
          >
            <Text style={styles.outlineButtonText}>
              CONHEÇA A EMPRESA
            </Text>

            <Ionicons
              name="arrow-forward"
              size={18}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   CARD DE PRODUTO
   ========================================================= */

function ProductCard({ product, navigation }) {
  return (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate("Produto", { product })
      }
    >
      <Image
        source={{ uri: product.image }}
        style={styles.productImage}
      />

      <View style={styles.productOverlay} />

      <View style={styles.productInfo}>
        <Text style={styles.productCategory}>
          {product.category}
        </Text>

        <Text style={styles.productName}>
          {product.name}
        </Text>

        <View style={styles.productArrow}>
          <Ionicons
            name="arrow-forward"
            size={16}
            color={COLORS.background}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

/* =========================================================
   PRODUTOS
   ========================================================= */

function ProductsScreen({ navigation }) {
  const [search, setSearch] = React.useState("");

  const products = PRODUCTS.filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <Header navigation={navigation} />

      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>CATÁLOGO</Text>

        <Text style={styles.pageTitle}>
          Materiais
        </Text>

        <Text style={styles.bodyText}>
          Consulte nossos materiais e fale com a equipe para
          verificar preço e disponibilidade atualizados.
        </Text>

        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={19}
            color={COLORS.muted}
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar material..."
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.productList}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              navigation={navigation}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   DETALHE DO PRODUTO
   ========================================================= */

function ProductScreen({ route, navigation }) {
  const { product } = route.params;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.detailImageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.detailImage}
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={COLORS.text}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.detailContent}>
          <Text style={styles.eyebrow}>
            {product.category}
          </Text>

          <Text style={styles.pageTitle}>
            {product.name}
          </Text>

          <Text style={styles.bodyText}>
            {product.description}
          </Text>

          <View style={styles.infoBox}>
            <Ionicons
              name="information-circle-outline"
              size={24}
              color={COLORS.primary}
            />

            <Text style={styles.infoText}>
              Consulte diretamente com a Mineração Ypiranga o
              preço e a disponibilidade atual.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.largeWhatsApp}
            onPress={() => openWhatsApp(product)}
          >
            <Ionicons
              name="logo-whatsapp"
              size={25}
              color="#07100A"
            />

            <View>
              <Text style={styles.largeWhatsAppTitle}>
                CONSULTAR PREÇO
              </Text>

              <Text style={styles.largeWhatsAppSubtitle}>
                Falar com nossa equipe
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   QUEM SOMOS
   ========================================================= */

function QuemSomosScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.eyebrow}>
          MINERAÇÃO YPIRANGA
        </Text>

        <Text style={styles.pageTitle}>
          Quem Somos
        </Text>

        <Text style={styles.bodyText}>
          A Mineração Ypiranga possui uma presença digital
          desenvolvida para apresentar seus produtos e facilitar
          o contato com seus clientes.
        </Text>

        <Feature
          icon="layers-outline"
          title="Materiais"
          text="Catálogo organizado para facilitar a consulta dos materiais."
        />

        <Feature
          icon="chatbubble-ellipses-outline"
          title="Atendimento"
          text="Contato direto com a equipe para consultar preços e disponibilidade."
        />

        <Feature
          icon="business-outline"
          title="Presença"
          text="Uma experiência digital moderna, profissional e sólida."
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function Feature({ icon, title, text }) {
  return (
    <View style={styles.feature}>
      <Ionicons
        name={icon}
        size={27}
        color={COLORS.primary}
      />

      <Text style={styles.featureTitle}>
        {title}
      </Text>

      <Text style={styles.featureText}>
        {text}
      </Text>
    </View>
  );
}

/* =========================================================
   FAQ
   ========================================================= */

const FAQS = [
  {
    question: "Como consulto o preço de um material?",
    answer:
      "Abra o produto desejado e toque em Consultar Preço. O aplicativo abrirá o WhatsApp para você falar com a equipe.",
  },
  {
    question: "Por que os preços não aparecem no aplicativo?",
    answer:
      "Os valores podem variar. Por isso, a consulta é feita diretamente com a equipe comercial.",
  },
  {
    question: "Como verifico a disponibilidade?",
    answer:
      "Entre em contato pelo WhatsApp para confirmar a disponibilidade atual.",
  },
  {
    question: "Posso falar diretamente com a empresa?",
    answer:
      "Sim. O aplicativo oferece acesso direto ao WhatsApp e ao telefone comercial.",
  },
];

function FAQScreen({ navigation }) {
  const [open, setOpen] = React.useState(null);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.eyebrow}>AJUDA</Text>

        <Text style={styles.pageTitle}>
          FAQ
        </Text>

        {FAQS.map((faq, index) => (
          <TouchableOpacity
            key={index}
            style={styles.faq}
            onPress={() =>
              setOpen(open === index ? null : index)
            }
          >
            <View style={styles.faqHeader}>
              <Text style={styles.faqQuestion}>
                {faq.question}
              </Text>

              <Ionicons
                name={open === index ? "remove" : "add"}
                size={21}
                color={COLORS.primary}
              />
            </View>

            {open === index && (
              <Text style={styles.faqAnswer}>
                {faq.answer}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   CONTATO
   ========================================================= */

function ContactScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.eyebrow}>
          FALE CONOSCO
        </Text>

        <Text style={styles.pageTitle}>
          Contato
        </Text>

        <Text style={styles.bodyText}>
          Entre em contato com a Mineração Ypiranga para
          consultar materiais, preços e disponibilidade.
        </Text>

        <TouchableOpacity
          style={styles.contactItem}
          onPress={() => openWhatsApp()}
        >
          <Ionicons
            name="logo-whatsapp"
            size={26}
            color={COLORS.whatsapp}
          />

          <View style={styles.contactContent}>
            <Text style={styles.contactLabel}>
              WHATSAPP COMERCIAL
            </Text>

            <Text style={styles.contactValue}>
              +55 44 3447-3610
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color={COLORS.muted}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.contactItem}
          onPress={callCompany}
        >
          <Ionicons
            name="call-outline"
            size={26}
            color={COLORS.primary}
          />

          <View style={styles.contactContent}>
            <Text style={styles.contactLabel}>
              TELEFONE
            </Text>

            <Text style={styles.contactValue}>
              3447-3610
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color={COLORS.muted}
          />
        </TouchableOpacity>

        <View style={styles.contactItem}>
          <Ionicons
            name="location-outline"
            size={26}
            color={COLORS.primary}
          />

          <View style={styles.contactContent}>
            <Text style={styles.contactLabel}>
              LOCALIZAÇÃO
            </Text>

            <Text style={styles.contactValue}>
              Endereço será atualizado após a mudança.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   LEGAL
   ========================================================= */

function LegalScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.eyebrow}>
          INFORMAÇÕES
        </Text>

        <Text style={styles.pageTitle}>
          Legal
        </Text>

        <Text style={styles.legalTitle}>
          Direitos autorais
        </Text>

        <Text style={styles.bodyText}>
          Os conteúdos, identidade visual, materiais institucionais
          e elementos pertencentes à Mineração Ypiranga devem ser
          utilizados respeitando os direitos aplicáveis.
        </Text>

        <Text style={styles.legalTitle}>
          Termos de uso
        </Text>

        <Text style={styles.bodyText}>
          As informações exibidas no aplicativo são informativas.
          Preços, disponibilidade e condições comerciais devem ser
          confirmados diretamente com a empresa.
        </Text>

        <Text style={styles.legalTitle}>
          Privacidade
        </Text>

        <Text style={styles.bodyText}>
          A política definitiva de privacidade deverá ser
          configurada de acordo com os dados efetivamente
          coletados pelo aplicativo.
        </Text>

        <Text style={styles.copyright}>
          © {new Date().getFullYear()} Mineração Ypiranga.
          Todos os direitos reservados.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   MENU
   ========================================================= */

function MenuScreen({ navigation }) {
  const menu = [
    ["Produtos", "Produtos", "cube-outline"],
    ["Quem Somos", "QuemSomos", "business-outline"],
    ["FAQ", "FAQ", "help-circle-outline"],
    ["Contato", "Contato", "call-outline"],
    ["Legal", "Legal", "document-text-outline"],
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />

      <View style={styles.menuPage}>
        <View style={styles.menuTop}>
          <Text style={styles.eyebrow}>
            MINERAÇÃO YPIRANGA
          </Text>

          <TouchableOpacity
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="close"
              size={30}
              color={COLORS.text}
            />
          </TouchableOpacity>
        </View>

        {menu.map(([label, route, icon]) => (
          <TouchableOpacity
            key={route}
            style={styles.menuItem}
            onPress={() => navigation.navigate(route)}
          >
            <Ionicons
              name={icon}
              size={24}
              color={COLORS.primary}
            />

            <Text style={styles.menuLabel}>
              {label}
            </Text>

            <Ionicons
              name="arrow-forward"
              size={20}
              color={COLORS.muted}
            />
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.whatsappButton}
          onPress={() => openWhatsApp()}
        >
          <Ionicons
            name="logo-whatsapp"
            size={19}
            color="#07100A"
          />

          <Text style={styles.whatsappButtonText}>
            FALAR NO WHATSAPP
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* =========================================================
   FOOTER
   ========================================================= */

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerBrand}>
        MINERAÇÃO YPIRANGA
      </Text>

      <Text style={styles.footerContact}>
        WhatsApp: +55 44 3447-3610
      </Text>

      <Text style={styles.footerContact}>
        Telefone: 3447-3610
      </Text>

      <Text style={styles.footerCopyright}>
        © {new Date().getFullYear()} Mineração Ypiranga.
        Todos os direitos reservados.
      </Text>
    </View>
  );
}

/* =========================================================
   NAVEGAÇÃO
   ========================================================= */

function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: COLORS.background,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Menu"
        component={MenuScreen}
      />

      <Stack.Screen
        name="Produtos"
        component={ProductsScreen}
      />

      <Stack.Screen
        name="Produto"
        component={ProductScreen}
      />

      <Stack.Screen
        name="QuemSomos"
        component={QuemSomosScreen}
      />

      <Stack.Screen
        name="FAQ"
        component={FAQScreen}
      />

      <Stack.Screen
        name="Contato"
        component={ContactScreen}
      />

      <Stack.Screen
        name="Legal"
        component={LegalScreen}
      />
    </Stack.Navigator>
  );
}

/* =========================================================
   APP
   ========================================================= */

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}

/* =========================================================
   ESTILOS
   ========================================================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    height: 76,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  logoArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  logoSymbol: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  logoSmall: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
  },

  logoLarge: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: 2,
  },

  menuButton: {
    padding: 5,
  },

  hero: {
    minHeight: 570,
    padding: 28,
    justifyContent: "flex-end",
    backgroundColor: "#151B1E",
  },

  heroTablet: {
    minHeight: 650,
    paddingHorizontal: 70,
  },

  heroDark: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.38)",
  },

  heroContent: {
    maxWidth: 700,
  },

  eyebrow: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 2.3,
    marginBottom: 12,
  },

  heroTitle: {
    color: COLORS.text,
    fontSize: 49,
    lineHeight: 53,
    fontWeight: "900",
    letterSpacing: -1.5,
  },

  gold: {
    color: COLORS.primary,
  },

  heroDescription: {
    color: "#D1D6D7",
    fontSize: 16,
    lineHeight: 25,
    marginTop: 20,
    maxWidth: 540,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    marginTop: 28,
    minHeight: 53,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    alignSelf: "flex-start",
  },

  primaryButtonText: {
    color: COLORS.background,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.3,
  },

  sectionHeader: {
    padding: 28,
    paddingBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 29,
    lineHeight: 34,
    fontWeight: "800",
  },

  productsHorizontal: {
    paddingHorizontal: 28,
    gap: 16,
    paddingBottom: 35,
  },

  productCard: {
    width: 265,
    height: 330,
    overflow: "hidden",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    position: "relative",
  },

  productImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  productOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.32)",
  },

  productInfo: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 20,
  },

  productCategory: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  productName: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: "900",
    marginTop: 3,
  },

  productArrow: {
    width: 34,
    height: 34,
    marginTop: 15,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  whatsappSection: {
    marginHorizontal: 20,
    marginBottom: 40,
    padding: 28,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  whatsappIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#0E1912",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  quoteTitle: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "800",
  },

  quoteDescription: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
    marginBottom: 22,
  },

  whatsappButton: {
    backgroundColor: COLORS.whatsapp,
    minHeight: 52,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    alignSelf: "flex-start",
  },

  whatsappButtonText: {
    color: "#07100A",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1,
  },

  aboutSection: {
    padding: 28,
    paddingBottom: 50,
  },

  bodyText: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 25,
    marginTop: 15,
  },

  outlineButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginTop: 25,
    minHeight: 52,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    maxWidth: 260,
  },

  outlineButtonText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },

  footer: {
    padding: 30,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: "center",
  },

  footerBrand: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 2,
  },

  footerContact: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 7,
  },

  footerCopyright: {
    color: "#687174",
    fontSize: 10,
    textAlign: "center",
    marginTop: 18,
  },

  page: {
    padding: 28,
    paddingBottom: 60,
  },

  pageTitle: {
    color: COLORS.text,
    fontSize: 42,
    lineHeight: 47,
    fontWeight: "900",
  },

  searchBox: {
    height: 52,
    marginTop: 25,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: COLORS.text,
    fontSize: 14,
  },

  productList: {
    marginTop: 25,
    gap: 18,
  },

  detailImageContainer: {
    height: 410,
    position: "relative",
  },

  detailImage: {
    width: "100%",
    height: "100%",
  },

  backButton: {
    position: "absolute",
    top: 18,
    left: 18,
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    alignItems: "center",
  },

  detailContent: {
    padding: 28,
  },

  infoBox: {
    marginTop: 25,
    padding: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    gap: 12,
  },

  infoText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
  },

  largeWhatsApp: {
    marginTop: 22,
    minHeight: 70,
    backgroundColor: COLORS.whatsapp,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  largeWhatsAppTitle: {
    color: "#07100A",
    fontWeight: "900",
    fontSize: 12,
    letterSpacing: 1,
  },

  largeWhatsAppSubtitle: {
    color: "#16351F",
    fontSize: 11,
    marginTop: 3,
  },

  feature: {
    backgroundColor: COLORS.surface,
    padding: 23,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  featureTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
    marginTop: 15,
  },

  featureText: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 7,
  },

  faq: {
    backgroundColor: COLORS.surface,
    padding: 20,
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  faqHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  faqQuestion: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    paddingRight: 15,
  },

  faqAnswer: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 15,
  },

  contactItem: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  contactContent: {
    flex: 1,
    marginLeft: 15,
  },

  contactLabel: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  contactValue: {
    color: COLORS.text,
    fontSize: 14,
    marginTop: 5,
  },

  legalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 30,
  },

  copyright: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 40,
    letterSpacing: 1,
  },

  menuPage: {
    flex: 1,
    padding: 28,
    backgroundColor: COLORS.background,
  },

  menuTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
  },

  menuItem: {
    minHeight: 65,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  menuLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
  },
});
