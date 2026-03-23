/**
 * AgriNewsScreen.js
 * 
 * PURPOSE:
 * - Displays latest agriculture news and updates
 * - Provides farmers with industry insights and government announcements
 * 
 * CONTENTS:
 * - News cards with headlines and descriptions
 * - Clean scrollable list view
 * - Apple-style minimalist design
 */

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { COLORS, SPACING } from '../../constants/theme';
import { LanguageContext } from '../../context/LanguageContext';

const AgriNewsScreen = () => {
  const { strings, language } = React.useContext(LanguageContext);

  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [tweetData, setTweetData] = useState(null);
  const recordingInterval = useRef(null);

  const newsData_en = [
    {
      headline: "Union Budget 2026: Farmers Await PM-KISAN Hike to ₹9,000",
      desc: "Ahead of the Feb 1 budget, there is strong speculation that the annual direct benefit transfer will be increased by 50% to help farmers manage rising fuel and labor costs."
    },
    {
      headline: "New 'Seed Act 2026' to Combat Counterfeit Seeds",
      desc: "The Indian government has introduced a bill in the current session to impose heavy penalties (up to ₹30 lakh) on the sale of fake or low-quality seeds, protecting farmers from major crop failures."
    },
    {
      headline: "India Eases Wheat Product Export Ban for 2026",
      desc: "The government has approved the export of 5 lakh tonnes of wheat products like atta and maida, signaling a surplus and providing price support for domestic wheat growers."
    },
    {
      headline: "Global Fertilizer Prices Stabilize at 2021 Levels",
      desc: "January 2026 reports show Urea and DAP prices have finally leveled out, providing relief for Northern Hemisphere farmers heading into the spring planting season."
    },
    {
      headline: "Record Brazil Soybean Harvest Hits Global Markets",
      desc: "A record-breaking 178 million tonne harvest in Brazil is putting downward pressure on global oilseed prices, which may impact export margins for other producers."
    },
    {
      headline: "AI-Driven 'Digital Twins' Launch for Smallholder Farmers",
      desc: "New mobile-based virtual farm simulations are being rolled out to help small farmers predict pest outbreaks and optimize irrigation with 90% accuracy using satellite data."
    },
    {
      headline: "International Year of the Woman Farmer 2026 Kicks Off",
      desc: "A year-long UN-backed initiative has launched to increase land ownership rights and credit access for female farmers, who now comprise nearly 40% of the global agri-workforce."
    },
    {
      headline: "CRISPR-Edited Drought-Resistant Wheat Enters Field Trials",
      desc: "The first batch of bioengineered wheat specifically designed to withstand extreme heat cycles has moved into commercial trials, offering a long-term solution to climate-driven yield loss."
    },
    {
      headline: "India Targets 1 Crore Farmers for 'Natural Farming' Shift",
      desc: "The National Mission on Natural Farming has reached a milestone, with 15,000 clusters now active across India to help farmers transition away from expensive chemical inputs."
    },
    {
      headline: "Satellite-Based Crop Insurance Speeds Up Payouts",
      desc: "Using high-resolution ISRO and NASA data, new insurance models are now settling claims for hail and flood damage in under 10 days, compared to the previous 6-month average."
    }
  ];

  const newsData_hi = [
    {
      headline: "केंद्रीय बजट 2026: किसानों को पीएम-किसान राशि बढ़कर ₹9,000 होने का इंतजार",
      desc: "1 फरवरी के बजट से पहले, अटकलें हैं कि ईंधन और श्रम की बढ़ती लागत को प्रबंधित करने में किसानों की मदद के लिए वार्षिक प्रत्यक्ष लाभ हस्तांतरण में 50% की वृद्धि की जाएगी।"
    },
    {
      headline: "नकली बीजों से निपटने के लिए नया 'बीज अधिनियम 2026'",
      desc: "भारत सरकार ने वर्तमान सत्र में एक विधेयक पेश किया है जिसमें नकली या कम गुणवत्ता वाले बीजों की बिक्री पर भारी जुर्माना (₹30 लाख तक) लगाया गया है।"
    },
    {
      headline: "भारत ने 2026 के लिए गेहूं उत्पाद निर्यात प्रतिबंध में ढील दी",
      desc: "सरकार ने आटा और मैदा जैसे गेहूं उत्पादों के 5 लाख टन के निर्यात को मंजूरी दी है, जो घरेलू गेहूं उत्पादकों के लिए मूल्य समर्थन प्रदान करता है।"
    },
    {
      headline: "वैश्विक उर्वरक की कीमतें 2021 के स्तर पर स्थिर",
      desc: "जनवरी 2026 की रिपोर्टों से पता चलता है कि यूरिया और डीएपी की कीमतें कम हो गई हैं, जिससे वसंत रोपण के मौसम में राहत मिली है।"
    },
    {
      headline: "रिकॉर्ड ब्राजील सोयाबीन फसल वैश्विक बाजारों में पहुंची",
      desc: "ब्राजील में रिकॉर्ड 178 मिलियन टन की फसल वैश्विक तिलहन की कीमतों पर दबाव डाल रही है, जिससे अन्य उत्पादकों के निर्यात मार्जिन पर असर पड़ सकता है।"
    },
    {
      headline: "छोटे किसानों के लिए एआई-संचालित 'डिजिटल ट्विन्स' लॉन्च",
      desc: "किसानों को कीट के प्रकोप की भविष्यवाणी करने और उपग्रह डेटा का उपयोग करके 90% सटीकता के साथ सिंचाई का अनुकूलन करने में मदद करने के लिए सिमुलेशन शुरू किए जा रहे हैं।"
    },
    {
      headline: "अंतर्राष्ट्रीय महिला किसान वर्ष 2026 की शुरुआत",
      desc: "महिला किसानों के लिए भूमि स्वामित्व अधिकार और ऋण पहुंच बढ़ाने के लिए पहल शुरू हुई है, जो अब वैश्विक कृषि कार्यबल का लगभग 40% है।"
    },
    {
      headline: "क्रिस्पर-संपादित सूखा-प्रतिरोधी गेहूं फ़ील्ड परीक्षणों में प्रवेश",
      desc: "अत्यधिक गर्मी का सामना करने के लिए डिज़ाइन किए गए बायोइंजीनियर गेहूं का वाणिज्यिक परीक्षण शुरू हो गया है।"
    },
    {
      headline: "भारत ने 'प्राकृतिक खेती' बदलाव के लिए 1 करोड़ किसानों का लक्ष्य रखा",
      desc: "प्राकृतिक खेती पर राष्ट्रीय मिशन के तहत अब 15,000 क्लस्टर सक्रिय हैं जो किसानों को महंगे रासायनिक इनपुट से दूर जाने में मदद करते हैं।"
    },
    {
      headline: "उपग्रह-आधारित फसल बीमा से भुगतान में तेजी",
      desc: "ISRO और NASA डेटा का उपयोग करते हुए, नए बीमा मॉडल अब ओलावृष्टि और बाढ़ के नुकसान के दावों को 10 दिनों से कम समय में निपटा रहे हैं।"
    }
  ];

  const newsData_mr = [
    {
      headline: "केंद्रीय अर्थसंकल्प 2026: शेतकऱ्यांना पीएम-किसान वाढ ₹9,000 होण्याची प्रतीक्षा",
      desc: "1 फेब्रुवारीच्या अर्थसंकल्पापूर्वी, इंधन आणि मजुरीचा वाढता खर्च व्यवस्थापित करण्यासाठी वार्षिक थेट लाभ हस्तांतरणात 50% वाढ केली जाईल अशी शक्यता आहे."
    },
    {
      headline: "बनावट बियाण्यांशी लढा देण्यासाठी नवीन 'बीज कायदा 2026'",
      desc: "बनावट बियाण्यांच्या विक्रीवर भारी दंड (₹30 लाखांपर्यंत) लादण्यासाठी सरकारने विधेयक मांडले आहे, ज्यामुळे शेतकऱ्यांचे पिकाच्या नुकसानीपासून संरक्षण होईल."
    },
    {
      headline: "भारताने 2026 साठी गहू उत्पादन निर्यात बंदी शिथिल केली",
      desc: "सरकारने आटा आणि मैदा यांसारख्या गहू उत्पादनांच्या 5 लाख टन निर्यातीला मंजुरी दिली आहे, ज्यामुळे स्थानिक गहू उत्पादकांना आधार मिळेल."
    },
    {
      headline: "जागतिक खतांच्या किमती 2021 च्या पातळीवर स्थिर",
      desc: "जानेवारी 2026 च्या अहवालानुसार युरिया आणि डीएपीच्या किमती खाली आल्या आहेत, ज्यामुळे शेतकऱ्यांना दिलासा मिळाला आहे."
    },
    {
      headline: "ब्राझीलच्या रेकॉर्ड सोयाबीन पिकाचा जागतिक बाजारावर परिणाम",
      desc: "ब्राझीलमध्ये 178 दशलक्ष टन विक्रमी पिकाचे उत्पादन झाल्यामुळे जागतिक तेलबियांच्या किमतींवर दबाव येत आहे."
    },
    {
      headline: "लहान शेतकऱ्यांसाठी एआय-आधारित 'डिजिटल ट्विन्स' लाँच",
      desc: "कीटक प्रादुर्भावाचा अंदाज घेण्यासाठी आणि उपग्रह डेटा वापरून 90% अचूकतेसह सिंचन ऑप्टिमाइझ करण्यासाठी नवीन सिस्टम सुरू केली जात आहे."
    },
    {
      headline: "आंतरराष्ट्रीय महिला शेतकरी वर्ष 2026 सुरू",
      desc: "महिला शेतकऱ्यांचे जमिनीचे मालकी हक्क आणि कर्ज उपलब्धता वाढवण्यासाठी संयुक्त राष्ट्र-समर्थित उपक्रम सुरू झाला आहे."
    },
    {
      headline: "क्रिस्पर-संपादित दुष्काळ-प्रतिरोधक गव्हाची शेत चाचणी सुरू",
      desc: "उष्णतेशी सामना करण्यासाठी डिझाइन केलेल्या गव्हाची पहिली तुकडी व्यावसायिक चाचण्यांमध्ये गेली आहे."
    },
    {
      headline: "'नैसर्गिक शेती' बदलासाठी भारताचे 1 कोटी शेतकऱ्यांचे लक्ष्य",
      desc: "नैसर्गिक शेतीवरील राष्ट्रीय मोहिमेने एक महत्त्वाचा टप्पा गाठला आहे, ज्यात आता 15,000 क्लस्टर सक्रिय आहेत."
    },
    {
      headline: "उपग्रह-आधारित पीक विम्यामुळे भरपाईत वेग",
      desc: "ISRO आणि NASA डेटा वापरून, नवीन विमा मॉडेल्स आता नुकसान भरपाईचे दावे 10 दिवसांपेक्षा कमी वेळेत निकाली काढत आहेत."
    }
  ];

  const newsData_gu = [
    {
      headline: "કેન્દ્રીય બજેટ 2026: ખેડૂતોને કિસાન સન્માન નિધિ વધીને ₹9,000 થવાની આશા",
      desc: "બજેટ પહેલાં, બળતણ અને મજૂરીના વધતા ખર્ચને પહોંચી વળવા માટે વાર્ષિક સીધા લાભ ટ્રાન્સફરમાં 50% વધારો થવાની શક્યતા છે."
    },
    {
      headline: "નકલી બિયારણ સામે લડવા માટે નવો 'બિયારણ કાયદો 2026'",
      desc: "નકલી બિયારણના વેચાણ પર ભારે દંડ (₹30 લાખ સુધી) લાદવા માટે બિલ રજૂ કર્યું છે, જે ખેડૂતોને પાક નિષ્ફળતાથી બચાવશે."
    },
    {
      headline: "ભારતે 2026 માટે ઘઉં ઉત્પાદનોની નિકાસ પરનો પ્રતિબંધ હળવો કર્યો",
      desc: "સરકારે લોટ અને મેંદા જેવા ઘઉંના ઉત્પાદનોની 5 લાખ ટન નિકાસને મંજૂરી આપી છે, જે ભાવ ટેકો પૂરો પાડે છે."
    },
    {
      headline: "વૈશ્વિક ખાતરના ભાવ 2021ના સ્તરે સ્થિર",
      desc: "જાન્યુઆરી 2026ના અહેવાલો દર્શાવે છે કે યુરિયા અને ડીએપીના ભાવ સ્થિર થયા છે, જે ખેડૂતોને રાહત આપે છે."
    },
    {
      headline: "બ્રાઝિલમાં રેકોર્ડ સોયાબીન પાક વૈશ્વિક બજારોમાં",
      desc: "બ્રાઝિલમાં રેકોર્ડ પાક વૈશ્વિક તેલીબિયાંના ભાવ પર દબાણ લાવી રહ્યો છે, જે અન્ય ઉત્પાદકોને અસર કરી શકે છે."
    },
    {
      headline: "નાના ખેડૂતો માટે AI-સંચાલિત 'ડિજિટલ ટ્વિન્સ' લોન્ચ",
      desc: "જીવાત ઉપદ્રવની આગાહી કરવા અને સેટેલાઇટ ડેટાનો ઉપયોગ કરીને સિંચાઈને શ્રેષ્ઠ બનાવવા માટે સિમ્યુલેશન શરૂ કરવામાં આવી રહ્યા છે."
    },
    {
      headline: "આંતરરાષ્ટ્રીય મહિલા ખેડૂતોનું વર્ષ 2026 શરૂ",
      desc: "મહિલા ખેડૂતો માટે જમીન માલિકી હક અને લોન એક્સેસ વધારવા માટે પહેલ શરૂ થઈ છે."
    },
    {
      headline: "દુષ્કાળ-પ્રતિરોધક ઘઉંની ફીલ્ડ ટ્રાયલ શરૂ",
      desc: "ગરમીનો સામનો કરવા માટે ખાસ તૈયાર કરાયેલ ગમે ઘઉંની કોમર્શિયલ ટ્રાયલ શરૂ થઈ છે."
    },
    {
      headline: "'પ્રાકૃતિક ખેતી' માટે ભારતનું 1 કરોડ ખેડૂતોનું લક્ષ્ય",
      desc: "પ્રાકૃતિક ખેતી મિશનમાં 15,000 ક્લસ્ટરો સક્રિય છે, જે રાસાયણિક ઇનપુટ્સથી દૂર રહેવામાં મદદ કરે છે."
    },
    {
      headline: "સેટેલાઇટ-આધારિત પાક વીમાથી ચૂકવણી ઝડપી",
      desc: "ISRO અને NASA ડેટાનો ઉપયોગ કરીને, નવા વીમા મોડલ હવે 10 દિવસથી ઓછા સમયમાં દાવા પતાવટ કરી રહ્યા છે."
    }
  ];

  const getNewsData = () => {
    switch (language) {
      case 'hi': return newsData_hi;
      case 'mr': return newsData_mr;
      case 'gu': return newsData_gu;
      default: return newsData_en; // Returns English for 'en' and any other default
    }
  };

  const newsData = getNewsData();

  const getCategoryIcon = (index) => {
    const icons = ['account-balance', 'verified', 'trending-up', 'attach-money', 'public', 'phone-android', 'people', 'science', 'eco', 'security'];
    return icons[index % icons.length];
  };

  const getCategoryColor = (index) => {
    const colors = ['#007AFF', '#34C759', '#FF9500', '#5856D6', '#FF2D55', '#5AC8FA', '#AF52DE', '#FF3B30', '#30B0C7', '#FFD60A'];
    return colors[index % colors.length];
  };

  const handleStartRecording = async () => {
    try {
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        Alert.alert('Permission Required', 'Please grant microphone permission to record audio.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(newRecording);
      setIsRecording(true);
      setRecordingDuration(0);

      recordingInterval.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
    }
  };

  const handleStopRecording = async () => {
    try {
      clearInterval(recordingInterval.current);
      setIsRecording(false);

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      setRecording(null);
      setRecordingDuration(0);

      if (uri) {
        await handleUploadAudio(uri);
      }
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert('Error', 'Failed to stop recording. Please try again.');
    }
  };

  const handleUploadAudio = async (audioUri) => {
    setIsUploading(true);

    try {
      const formData = new FormData();
      const filename = audioUri.split('/').pop() || 'recording.m4a';
      const match = /\.(\w+)$/.exec(filename);
      const extension = match ? match[1] : 'm4a';

      const mimeTypes = {
        'm4a': 'audio/m4a',
        'mp3': 'audio/mpeg',
        'wav': 'audio/wav',
        'webm': 'audio/webm',
      };

      formData.append('audio', {
        uri: audioUri,
        name: filename,
        type: mimeTypes[extension] || 'audio/m4a',
      });

      const response = await fetch('https://cabbagy-lathlike-domenic.ngrok-free.dev/chat/audio-to-tweet', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      setTweetData(data);

      if (data.status === 'posted') {
        setUploadSuccess(true);
      } else {
        Alert.alert('Posting Failed', data.status || 'Unable to post to X. Please try again.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      Alert.alert('Error', 'Failed to post to X. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCloseModal = () => {
    if (isRecording) {
      clearInterval(recordingInterval.current);
      recording?.stopAndUnloadAsync();
    }
    setShowRecordingModal(false);
    setIsRecording(false);
    setRecording(null);
    setRecordingDuration(0);
    setIsUploading(false);
    setUploadSuccess(false);
    setTweetData(null);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.headerTitle}>{strings.NAVIGATION.NEWS}</Text>
            <Text style={styles.headerSubtitle}>Agriculture insights</Text>
          </View>
          <TouchableOpacity
            style={styles.postButton}
            onPress={() => setShowRecordingModal(true)}
            activeOpacity={0.7}
          >
            <MaterialIcons name="mic" size={18} color="#FFFFFF" />
            <Text style={styles.postButtonText}>Post on X</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {newsData.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.newsCard}
            activeOpacity={0.7}
          >
            <View style={styles.newsHeader}>
              <View style={[styles.iconWrapper, { backgroundColor: getCategoryColor(index) + '15' }]}>
                <MaterialIcons name={getCategoryIcon(index)} size={20} color={getCategoryColor(index)} />
              </View>
              <View style={styles.timeWrapper}>
                <MaterialIcons name="access-time" size={12} color="#8E8E93" />
                <Text style={styles.timeText}>{index + 1}h ago</Text>
              </View>
            </View>

            <Text style={styles.headline}>{item.headline}</Text>
            <Text style={styles.description}>{item.desc}</Text>

            <View style={styles.footer}>
              <TouchableOpacity style={styles.readMoreButton}>
                <Text style={styles.readMoreText}>Read More</Text>
                <MaterialIcons name="arrow-forward" size={14} color="#007AFF" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Audio Recording Modal */}
      <Modal
        visible={showRecordingModal}
        transparent
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Post on X</Text>
              <TouchableOpacity onPress={handleCloseModal}>
                <MaterialIcons name="close" size={24} color="#000000" />
              </TouchableOpacity>
            </View>

            {uploadSuccess ? (
              <View style={styles.successContainer}>
                <View style={styles.successIcon}>
                  <MaterialIcons name="check-circle" size={64} color="#34C759" />
                </View>
                <Text style={styles.successTitle}>Successfully Posted!</Text>
                <Text style={styles.successMessage}>
                  Your tweet has been posted to X
                </Text>
                {tweetData?.tweet_url && (
                  <Text style={styles.tweetPreview} numberOfLines={3}>
                    {tweetData.polished_tweet}
                  </Text>
                )}
                <TouchableOpacity
                  style={styles.doneButton}
                  onPress={handleCloseModal}
                  activeOpacity={0.7}
                >
                  <Text style={styles.doneButtonText}>{strings.COMMON.DONE}</Text>
                </TouchableOpacity>
              </View>
            ) : isUploading ? (
              <View style={styles.uploadingContainer}>
                <ActivityIndicator size="large" color="#000000" />
                <Text style={styles.uploadingText}>Posting to X...</Text>
                <Text style={styles.uploadingHint}>Processing your audio</Text>
              </View>
            ) : (
              <>
                <View style={styles.recordingArea}>
                  <View style={[styles.waveformContainer, isRecording && styles.waveformRecording]}>
                    <MaterialIcons
                      name="mic"
                      size={48}
                      color={isRecording ? "#FF3B30" : "#8E8E93"}
                    />
                  </View>

                  <Text style={styles.recordingStatus}>
                    {isRecording ? 'Recording...' : 'Tap to start recording'}
                  </Text>

                  {isRecording && (
                    <Text style={styles.recordingTimer}>{formatTime(recordingDuration)}</Text>
                  )}
                </View>

                <View style={styles.modalActions}>
                  {!isRecording ? (
                    <TouchableOpacity
                      style={styles.recordButton}
                      onPress={handleStartRecording}
                      activeOpacity={0.7}
                    >
                      <MaterialIcons name="fiber-manual-record" size={32} color="#FFFFFF" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.stopButton}
                      onPress={handleStopRecording}
                      activeOpacity={0.7}
                    >
                      <MaterialIcons name="stop" size={32} color="#FFFFFF" />
                    </TouchableOpacity>
                  )}
                </View>

                <Text style={styles.modalHint}>
                  Record your agriculture update to post on X
                </Text>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    paddingHorizontal: SPACING.LARGE,
    paddingTop: SPACING.MEDIUM,
    paddingBottom: SPACING.MEDIUM,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
    letterSpacing: 0.2,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '400',
    marginTop: 2,
  },
  postButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000000',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 22,
    gap: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  postButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.LARGE,
    paddingBottom: SPACING.BOTTOM_NAV,
  },
  newsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 2,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
  },
  headline: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    lineHeight: 23,
    marginBottom: 8,
    letterSpacing: -0.4,
  },
  description: {
    fontSize: 14,
    color: '#3C3C43',
    lineHeight: 20,
    fontWeight: '400',
    marginBottom: 12,
  },
  footer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  readMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMoreText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.LARGE,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
  },
  recordingArea: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  waveformContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  waveformRecording: {
    backgroundColor: '#FFEBEE',
  },
  recordingStatus: {
    fontSize: 16,
    color: '#3C3C43',
    fontWeight: '500',
    marginBottom: 8,
  },
  recordingTimer: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
  },
  modalActions: {
    alignItems: 'center',
    marginBottom: 16,
  },
  recordButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  stopButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#8E8E93',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  modalHint: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 18,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  successIcon: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  successMessage: {
    fontSize: 15,
    color: '#8E8E93',
    marginBottom: 20,
    textAlign: 'center',
  },
  tweetPreview: {
    fontSize: 14,
    color: '#3C3C43',
    backgroundColor: '#F2F2F7',
    padding: 12,
    borderRadius: 12,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 20,
  },
  doneButton: {
    backgroundColor: '#000000',
    paddingHorizontal: 48,
    paddingVertical: 14,
    borderRadius: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  uploadingContainer: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  uploadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginTop: 20,
    marginBottom: 8,
  },
  uploadingHint: {
    fontSize: 14,
    color: '#8E8E93',
  },
});

export default AgriNewsScreen;
