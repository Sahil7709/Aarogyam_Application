import { useRouter } from "expo-router";
import { ChevronDown, ChevronRight, Search } from "lucide-react-native";
import React, { useState } from "react";
import {
  ImageBackground,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const FAQScreen = () => {
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState(
    "Functional and Precision Medicine"
  );
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>(
    {}
  );
  const [searchQuery, setSearchQuery] = useState("");

  /** Replace these with your image URLs or local imports */
  // const banner1 = { uri: "https://yourcdn.com/faq-banner-1.png" };
  // const banner2 = { source: "/app/assets/faq.png" };

  const faqData: Record<
    string,
    { question: string; answer: string }[]
  > = {
    "Functional and Precision Medicine": [
      {
        question: "What is functional or precision medicine at Aarogyam?",
        answer:
          "Functional Precision Medicine at Aarogyam is a holistic, patient-centered approach that looks for the root causes of chronic disease and designs personalized treatment using advanced diagnostics, nutrition, lifestyle, and medical interventions.",
      },
      {
        question: "How does Aarogyam personalize healthcare for each individual?",
        answer:
          "Aarogyam uses genetic, nutritional, and lifestyle assessments to create individualized plans, ensuring that treatment is tailored to each patient’s unique needs and health history.",
      },
      {
        question:
          "What types of conditions are addressed by the Functional Precision Medicine program?",
        answer:
          "The program addresses diabetes, metabolic disorders, thyroid issues, hormonal imbalances, gut health problems, PCOS, autoimmune conditions, cardiovascular health, stress, fatigue, and mental wellbeing.",
      },
      {
        question: "What is the process of receiving care through this program?",
        answer:
          "Patients undergo in-depth consultations, advanced testing, receive a personalized plan, and continuous monitoring to manage and prevent health conditions effectively.",
      },
      {
        question: "How does Aarogyam's approach differ from traditional medicine?",
        answer:
          "Unlike symptom management alone, Aarogyam's method focuses on prevention and treats the body as an interconnected system, integrating lifestyle, nutrition, and advanced diagnostics.",
      },
      {
        question:
          "Who can benefit from Aarogyam’s functional and precision medicine services?",
        answer:
          "Anyone seeking personalized, preventive care, especially for chronic and lifestyle-related conditions, can benefit from Aarogyam’s services.",
      },
    ],
    "Andrology and Sexual Wellness": [
      {
        question:
          "What is andrology, and who should consider andrology services at Aarogyam?",
        answer:
          "Andrology is a medical specialty focused on male reproductive health, sexual function, and urological concerns; men facing issues like infertility, erectile dysfunction, or hormonal imbalance should consider these services.",
      },
      {
        question:
          "What conditions does the Andrology and Sexual Wellness program treat?",
        answer:
          "The program treats erectile dysfunction, premature ejaculation, male infertility, low testosterone, prostate health issues, Peyronie’s disease, performance anxiety, and stress-related sexual concerns.",
      },
      {
        question: "How is patient confidentiality and privacy maintained?",
        answer:
          "Aarogyam provides confidential consultations in a safe, judgment-free environment, prioritizing empathy and privacy throughout the care process.",
      },
      {
        question:
          "What is included in a personalized care plan for men’s sexual wellness?",
        answer:
          "Plans may include medication, therapy, lifestyle changes, fitness and nutritional support, and ongoing counseling to address physical and emotional wellness.",
      },
      {
        question:
          "Does the program provide mental health and counseling support along with medical treatment?",
        answer:
          "Yes, Aarogyam combines medical care with counseling, nutrition guidance, and mental wellbeing strategies for complete wellness.",
      },
    ],
    "Nutrition Services": [
      {
        question:
          "Why is nutrition considered the cornerstone of the approach at Aarogyam?",
        answer:
          "Aarogyam regards nutrition as essential for cellular repair, renewal, and resilience, integrating ancient wisdom and modern science to promote sustainable health.",
      },
      {
        question:
          "What are the key benefits of personalized nutrition guidance offered by Aarogyam?",
        answer:
          "Benefits include strengthened cells, protection against degeneration, delayed Ageing, correction of metabolic and hormonal imbalances, and improved preventive health.",
      },
      {
        question:
          "How does Aarogyam address metabolic, hormonal, or gut-related imbalances through nutrition?",
        answer:
          "The platform uses personalized dietary strategies to correct root causes of these imbalances, supporting body function with essential nutrients and mindful eating.",
      },
      {
        question:
          "Can nutrition services help with preventive health and longevity?",
        answer:
          "Yes, Aarogyam’s nutrition strategies support longevity and preventive health by building resilience against lifestyle disorders through functional foods and nutrition counseling.",
      },
    ],
    "IV Therapy": [
      {
        question: "What is IV therapy, and what are its potential benefits?",
        answer:
          "IV therapy at Aarogyam delivers vitamins and nutrients directly into the bloodstream, helping boost immunity, increase energy, rehydrate the body, and potentially improve various symptoms.",
      },
      {
        question: "Who might consider IV vitamin therapy at Aarogyam?",
        answer:
          "People seeking an immunity boost, fast recovery from dehydration, allergy relief, or enhanced energy and wellbeing may consider IV therapy at Aarogyam.",
      },
      {
        question: "What makes IV therapy different from oral supplements?",
        answer:
          "IV therapy provides higher nutrient absorption and faster effects since nutrients are delivered directly to the bloodstream, bypassing digestion.",
      },
      {
        question:
          "Are there specific symptoms or conditions that IV therapy can help improve?",
        answer:
          "IV therapy may help with infections, fatigue, dehydration, certain allergies, and other symptoms like muscle spasms or eyesight issues, as reported by past recipients.",
      },
    ],
    "Mental Health": [
      {
        question: "What is Aarogyam’s philosophy on mental health and wellbeing?",
        answer:
          "Aarogyam focuses on holistic mental wellbeing, emphasizing self-awareness, emotional regulation, resilience, and building a healthy mindset for inner and outer growth.",
      },
      {
        question:
          "How do experts at Aarogyam address both inner and outer growth for mental wellness?",
        answer:
          "Specialized experts help rebuild personality, empower individuals, and support their emotional, social, and physical wellbeing through personalized psychological care.",
      },
      {
        question:
          "What kinds of mental health issues or disruptions are addressed by the platform?",
        answer:
          "Aarogyam helps with disruptions, disabilities, and challenges related to mindset, emotional regulation, resilience, confidence, and self-esteem.",
      },
      {
        question:
          "Does Aarogyam offer holistic psychological support, including self-awareness and resilience building?",
        answer:
          "Yes, the platform offers holistic psychological support aimed at fostering self-awareness, resilience, and personal growth, guided by expert human resilience psychologists.",
      },
    ],
  };

  const categories = Object.keys(faqData);

  const filteredFaqs =
    searchQuery.trim() === ""
      ? faqData[activeCategory]
      : categories.flatMap((category) =>
        faqData[category]
          .filter(
            (faq) =>
              faq.question
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
              faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((faq) => ({ ...faq, category }))
      );

  const toggleQuestion = (key: string) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <ScrollView className="flex-1 bg-[#fdf9f5]">
      {/* TOP BANNER */}
      <ImageBackground
        source={require("../../assets/images/faq.png")}
        resizeMode="cover"
        className="w-full h-80 justify-center items-center"
        imageStyle={{ opacity: 0.8 }}
      >
        <View className="px-6 items-center">
          <Text className="text-gray-700 text-3xl font-bold mb-6">
            Frequently Asked Questions
          </Text>

          {/* SEARCH */}
          <View className="w-full bg-black/40 rounded-2xl p-4 flex-row items-center">
            <Search size={22} color="white" className="mr-3" />
            <TextInput
              placeholder="Search questions..."
              placeholderTextColor="#fff"
              className="flex-1 text-white text-base"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>
      </ImageBackground>

      {/* CATEGORIES */}
      {searchQuery.trim() === "" && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mt-4"
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setActiveCategory(category)}
              className={`px-4 py-2 mr-3 rounded-lg ${activeCategory === category
                ? "bg-orange-600"
                : "bg-orange-100"
                }`}
            >
              <Text
                className={`font-semibold ${activeCategory === category
                  ? "text-white"
                  : "text-orange-700"
                  }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* FAQ LIST */}
      <View className="px-4 mt-6">
        {filteredFaqs.length === 0 ? (
          <Text className="text-gray-500 text-center mt-10">
            No results found.
          </Text>
        ) : (
          filteredFaqs.map((faq, index) => {
            const key = `${faq.category || activeCategory}-${index}`;
            const open = openQuestions[key];

            return (
              <View
                key={index}
                className="bg-slate-300 rounded-xl p-4 mb-3 shadow-sm border-l-4 border-orange-200"
              >
                <TouchableOpacity
                  onPress={() => toggleQuestion(key)}
                  className="flex-row justify-between items-start"
                >
                  <Text className="text-gray-900 font-semibold flex-1 text-base">
                    {faq.question}
                  </Text>

                  {open ? (
                    <ChevronDown size={24} color="#ea580c" />
                  ) : (
                    <ChevronRight size={24} color="#6b7280" />
                  )}
                </TouchableOpacity>

                {open && (
                  <Text className="text-gray-600 mt-3 leading-6 text-sm border-t border-gray-100 pt-3">
                    {faq.answer}
                  </Text>
                )}
              </View>
            );
          })
        )}
      </View>

      {/* CTA SECTION */}
        <View className="items-center px-8">
          <Text className="text-gray-700 text-2xl font-bold mb-2">
            Still have questions?
          </Text>

          <Text className="text-gray-700/90 text-base mb-5 text-center">
            Our care team is ready to assist you.
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/screens/contact")}
            className="bg-[#0d493d] px-6 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold text-base">
              Contact Us
            </Text>
          </TouchableOpacity>
        </View>
    </ScrollView>
  );
};

export default FAQScreen;
