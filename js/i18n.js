/**
 * MOPH Queue System - Internationalization (i18n)
 * Supports Thai (th) and English (en)
 */

const i18n = {
    currentLang: 'th',
    translations: {
        th: {
            // Header
            login: 'เข้าสู่ระบบ (สำหรับเจ้าหน้าที่)',
            nav_home: 'หน้าหลัก',
            nav_booking: 'จองคิว',
            nav_manage: 'ยกเลิกคิว / เลื่อนคิว / พิมพ์ใบคิว',
            nav_survey: 'ประเมินความพึงพอใจ',

            // Hero
            hero_title: 'ระบบจองคิวออนไลน์',
            hero_subtitle: 'กรมสนับสนุนบริการสุขภาพ',
            hero_desc: 'จองคิวออนไลน์ ยกเลิกคิว เลื่อนคิว พิมพ์ใบคิว ได้สะดวก รวดเร็ว ปลอดภัย',
            btn_book_now: 'จองคิวเลย',
            btn_manage_booking: 'จัดการคิวของฉัน',

            // How it works
            how_it_works: 'วิธีการจองคิว',
            step1_title: 'เลือกหน่วยบริการและประเภทงาน',
            step1_desc: 'เลือกหน่วยงานและระบบงานที่ต้องการขอรับบริการ จากนั้นกดปุ่ม "ถัดไป"',
            step2_title: 'เลือกวันที่และช่วงเวลาจอง',
            step2_desc: 'คิวที่สามารถจองได้ จะเป็นปุ่มสีเขียวระบุคำว่า "ว่าง" เลือกกดเข้าไปได้',
            step3_title: 'กรอกรายละเอียดข้อมูลการจอง',
            step3_desc: 'เลขบัตรประชาชน 13 หลัก ชื่อ-นามสกุล หน่วยงาน เบอร์โทรศัพท์ อีเมล กด "บันทึกการจอง"',
            step4_title: 'รับรหัสอ้างอิงและพิมพ์ใบจอง',
            step4_desc: 'ระบบจะสุ่มรหัสอ้างอิง 6 หลัก สำหรับเลื่อน/ยกเลิก/พิมพ์ใบจอง (ต้องใช้ควบคู่กับเลขบัตรประชาชน)',

            // Services
            service_categories: 'หมวดหมู่บริการ',
            svc_hospital: 'โรงพยาบาล',
            svc_hospital_desc: 'จองคิวบริการสาธารณสุข โรงพยาบาลทั่วประเทศ',
            svc_medical8: 'งานประกอบโรคศิลปะ 8 สาขา',
            svc_medical8_desc: 'จองคิวขอรับบริการใบอนุญาตประกอบโรคศิลปะ',
            svc_medical3: 'งานประกอบโรคศิลปะ 3 ศาสตร์',
            svc_medical3_desc: 'จองคิวขอรับบริการใบอนุญาต 3 ศาสตร์',
            svc_advertising: 'งานโฆษณาสถานพยาบาล',
            svc_advertising_desc: 'จองคิวขอรับบริการอนุญาตโฆษณาสถานพยาบาล',
            svc_ivf: 'งานเทคโนโลยีเจริญพันธุ์ (IVF)',
            svc_ivf_desc: 'จองคิวขอรับบริการเทคโนโลยีช่วยการเจริญพันธุ์',
            svc_healthbiz: 'สถานประกอบการเพื่อสุขภาพ',
            svc_healthbiz_desc: 'สปา พนักงานนวด ผู้ดำเนินการสปา',

            // Terms
            terms_title: 'ข้อกำหนด/เงื่อนไขในการให้บริการ',
            rule1_title: '1. การจองคิวล่วงหน้า',
            rule1_desc: 'สามารถจองคิวล่วงหน้าได้ 7 วันทำการ (ยกเว้น วันเสาร์-อาทิตย์ และ วันหยุดนักขัตฤกษ์)',
            rule2_title: '2. จำนวนคิวต่อคน',
            rule2_desc: 'จองล่วงหน้าได้ 1 คิว/ 1 คน',
            rule3_title: '3. บริการต่อคิว',
            rule3_desc: 'ให้บริการ 1 คิว ต่อ 1 ราย (สถานประกอบการ/สถานพยาบาล)',
            rule4_title: '4. การเลื่อนคิว',
            rule4_desc: 'ต้องเลื่อนก่อนวันที่ขอรับบริการอย่างน้อย 1 วัน และสามารถเลื่อนล่วงหน้าออกไปได้ 7 วัน',
            rule5_title: '5. เวลามารับบริการ',
            rule5_desc: 'ต้องมาก่อนเวลาที่จองคิวไว้ 10 นาที หากมาสายเกิน 10 นาที ถือว่าเสียสิทธิ์การจอง',
            rule6_title: '6. เงื่อนไขเพิ่มเติม',
            rule6_desc: 'ให้บริการเฉพาะบุคคลที่มีชื่อตรงตามที่จองมาเท่านั้น ไม่สามารถมอบอำนาจผู้แทนอื่นได้',
            view_all_terms: 'ดูเงื่อนไขทั้งหมด (6.1 - 7)',
            rule61_title: '6.1',
            rule61_desc: 'ให้บริการเฉพาะบุคคลที่มีชื่อตรงตามที่จองมาเท่านั้น ไม่สามารถมอบอำนาจหรือผู้แทนอื่นมาใช้บริการแทนได้',
            rule62_title: '6.2',
            rule62_desc: 'ระยะเวลาในการให้บริการคิวละ 20 นาที เป็นการประมาณการ อาจมีความคลาดเคลื่อนได้ หรือเหตุสุดวิสัย เช่น ปัญหาเครือข่าย ไฟฟ้าดับ',
            rule63_title: '6.3',
            rule63_desc: 'เจ้าหน้าที่มีสิทธิพิจารณายกเลิกการให้บริการและให้รับบัตรคิวใหม่ ณ หน่วยบริการ เช่น มีเอกสารไม่ครบถ้วน',
            rule64_title: '6.4',
            rule64_desc: 'หากมีเหตุจำเป็นต้องใช้ดุลยพินิจ ให้ถือคำวินิจฉัยของเจ้าหน้าที่บริการเป็นที่สิ้นสุด',
            rule7_title: '7.',
            rule7_desc: 'ในวันที่มาติดต่อรับบริการ โปรดแสดงใบจองคิวเพื่อยืนยันตัวตนกับเจ้าหน้าที่ ณ จุดที่ได้กำหนด',

            // Quick Access
            quick_access: 'เมนูด่วน',
            quick_book: 'จองคิวใหม่',
            quick_book_desc: 'เลือกหน่วยบริการ วันที่ เวลา และกรอกข้อมูลจอง',
            quick_manage: 'ยกเลิก/เลื่อน/พิมพ์ใบคิว',
            quick_manage_desc: 'กรอกเลขบัตรประชาชนและรหัสอ้างอิง 6 หลัก',
            quick_survey: 'ประเมินความพึงพอใจ',
            quick_survey_desc: 'ให้คะแนนและแสดงความคิดเห็นต่อบริการ',
            quick_faq: 'คำถามที่พบบ่อย',
            quick_faq_desc: 'คำตอบสำหรับคำถามทั่วไปเกี่ยวกับการจองคิว',

            // Announcement
            ann_title: 'ข้อความประกาศ',
            ann_desc: 'ระบบจองคิวออนไลน์จะปิดปรับปรุงระบบทุกวันเสาร์-อาทิตย์ เวลา 02.00-04.00 น. ขออภัยในความไม่สะดวกครับ',

            // Footer
            footer_contact: 'ติดต่อเรา',
            footer_phone: 'โทร. 0-2590-1000',
            footer_email: 'support@hss.moph.go.th',
            footer_links: 'ลิงก์ที่เกี่ยวข้อง',
            link_moph: 'กระทรวงสาธารณสุข',
            link_hss: 'กรมสนับสนุนบริการสุขภาพ',
            link_mophconnect: 'MOPH Connect',
            link_privacy: 'นโยบายความเป็นส่วนตัว',
            footer_support: 'ช่องทางช่วยเหลือ',
            link_faq: 'คำถามที่พบบ่อย (FAQ)',
            link_contact: 'ติดต่อฝ่ายสนับสนุน',
            link_manual: 'คู่มือการใช้งาน',
            copyright: '© 2025 กรมสนับสนุนบริการสุขภาพ กระทรวงสาธารณสุข สงวนลิขสิทธิ์',
            version: 'เวอร์ชัน 1.0.0',

            // Common
            loading: 'กำลังโหลด...',
            save: 'บันทึก',
            cancel: 'ยกเลิก',
            confirm: 'ยืนยัน',
            close: 'ปิด',
            back: 'ย้อนกลับ',
            next: 'ถัดไป',
            previous: 'ก่อนหน้า',
            submit: 'ส่งข้อมูล',
            reset: 'รีเซ็ต',
            search: 'ค้นหา',
            print: 'พิมพ์',
            download: 'ดาวน์โหลด',
            edit: 'แก้ไข',
            delete: 'ลบ',
            view: 'ดูรายละเอียด',
            select: 'เลือก',
            required: 'จำเป็น',
            optional: 'ไม่จำเป็น',
            yes: 'ใช่',
            no: 'ไม่',
            ok: 'ตกลง',
            error: 'เกิดข้อผิดพลาด',
            success: 'สำเร็จ',
            warning: 'คำเตือน',
            info: 'ข้อมูล',

            // Booking Page
            booking_title: 'จองคิวออนไลน์',
            booking_subtitle: 'เลือกหน่วยบริการ ประเภทงาน วันที่ และเวลาที่ต้องการ',
            step_service: 'เลือกบริการ',
            step_datetime: 'เลือกวันที่/เวลา',
            step_details: 'กรอกข้อมูล',
            step_confirm: 'ยืนยันการจอง',
            select_organization: 'เลือกหน่วยบริการ',
            select_service_type: 'เลือกประเภทงาน',
            select_date: 'เลือกวันที่',
            select_time: 'เลือกเวลา',
            org_placeholder: '-- กรุณาเลือกหน่วยบริการ --',
            service_placeholder: '-- กรุณาเลือกประเภทงาน --',
            id_card_label: 'เลขบัตรประชาชน 13 หลัก',
            id_card_placeholder: 'กรุณากรอกเลขบัตรประชาชน 13 หลัก',
            first_name_label: 'ชื่อ',
            first_name_placeholder: 'กรุณากรอกชื่อ',
            last_name_label: 'นามสกุล',
            last_name_placeholder: 'กรุณากรอกนามสกุล',
            organization_label: 'หน่วยงาน/สังกัด',
            organization_placeholder: 'กรุณากรอกหน่วยงาน/สังกัด',
            phone_label: 'เบอร์โทรศัพท์ติดต่อ',
            phone_placeholder: '08xxxxxxxx',
            email_label: 'อีเมล',
            email_placeholder: 'example@email.com',
            terms_agree: 'ฉันยอมรับข้อกำหนดและเงื่อนไขการใช้บริการ',
            booking_summary: 'สรุปการจองคิว',
            ref_code: 'รหัสอ้างอิง',
            booking_success: 'จองคิวสำเร็จ!',
            booking_ref_msg: 'รหัสอ้างอิงของคุณคือ',
            keep_ref: 'โปรดจดจำรหัสนี้ไว้ เพื่อใช้ในการเลื่อนคิว ยกเลิกคิว หรือพิมพ์ใบจอง',
            print_ticket: 'พิมพ์ใบจอง',
            back_home: 'กลับหน้าหลัก',

            // Manage Page
            manage_title: 'จัดการคิวของฉัน',
            manage_subtitle: 'ยกเลิกคิว เลื่อนคิว พิมพ์ใบคิว',
            id_card_manage: 'เลขบัตรประชาชน 13 หลัก',
            ref_code_manage: 'รหัสอ้างอิง 6 หลัก',
            search_booking: 'ค้นหาการจอง',
            no_booking_found: 'ไม่พบข้อมูลการจอง กรุณาตรวจสอบเลขบัตรประชาชนและรหัสอ้างอิงอีกครั้ง',
            booking_info: 'ข้อมูลการจอง',
            booking_status: 'สถานะ',
            status_waiting: 'รอรับบริการ',
            status_served: 'รับบริการแล้ว',
            status_cancelled: 'ยกเลิกแล้ว',
            status_rescheduled: 'เลื่อนคิวแล้ว',
            action_cancel: 'ยกเลิกคิว',
            action_reschedule: 'เลื่อนคิว',
            action_print: 'พิมพ์ใบคิว',
            confirm_cancel: 'คุณแน่ใจหรือไม่ที่จะยกเลิกคจำนวนนี้? การกระทำนี้ไม่สามารถย้อนกลับได้',
            cancel_success: 'ยกเลิกคิวสำเร็จ',
            reschedule_title: 'เลื่อนคิว',
            reschedule_select_date: 'เลือกวันที่ใหม่',
            reschedule_select_time: 'เลือกเวลาใหม่',
            reschedule_success: 'เลื่อนคิวสำเร็จ',

            // Survey Page
            survey_title: 'ประเมินความพึงพอใจ',
            survey_subtitle: 'ช่วยให้คะแนนบริการเพื่อปรับปรุงคุณภาพการให้บริการ',
            rating_overall: 'ความพึงพอใจโดยรวม',
            rating_staff: 'เจ้าหน้าที่ให้บริการ',
            rating_facility: 'สถานที่/สิ่งอำนวยความสะดวก',
            rating_time: 'ความแม่นยำของเวลา',
            rating_process: 'ขั้นตอนการให้บริการ',
            comment_label: 'ข้อเสนอแนะ/ความคิดเห็นเพิ่มเติม',
            comment_placeholder: 'เขียนข้อเสนอแนะของคุณที่นี่...',
            submit_survey: 'ส่งการประเมิน',
            survey_thanks: 'ขอบคุณสำหรับการประเมินความพึงพอใจ',

            // Login Page
            login_title: 'เข้าสู่ระบบเจ้าหน้าที่',
            login_subtitle: 'กรุณาเข้าสู่ระบบเพื่อเข้าถึงเมนูจัดการ',
            username_label: 'ชื่อผู้ใช้',
            password_label: 'รหัสผ่าน',
            remember_me: 'จดจำการเข้าสู่ระบบ',
            forgot_password: 'ลืมรหัสผ่าน?',
            login_btn: 'เข้าสู่ระบบ',
            login_error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',

            // FAQ Page
            faq_title: 'คำถามที่พบบ่อย (FAQ)',
            faq_search: 'ค้นหาคำถาม...',
            faq_q1: 'จองคิวล่วงหน้าได้กี่วัน?',
            faq_a1: 'สามารถจองคิวล่วงหน้าได้ 7 วันทำการ (ไม่นับวันเสาร์-อาทิตย์ และวันหยุดนักขัตฤกษ์)',
            faq_q2: 'จองคิวได้กี่คิวต่อคน?',
            faq_a2: 'จองล่วงหน้าได้ 1 คิวต่อ 1 คน',
            faq_q3: 'ลืมรหัสอ้างอิงทำไง?',
            faq_a3: 'หากลืมรหัสอ้างอิง ไม่สามารถดึงข้อมูลคืนมาได้ กรุณาจองคิวใหม่',
            faq_q4: 'มาสาย 10 นาที จะยังรับบริการได้ไหม?',
            faq_a4: 'หากมาสายเกินเวลาจอง 10 นาที ถือว่าเสียสิทธิ์การจอง ทันที ต้องรับบัตรคิว ณ หน่วยบริการตามปกติ',
            faq_q5: 'สามารถมอบอำนาจคนอื่นไปรับบริการแทนได้ไหม?',
            faq_a5: 'ไม่สามารถ ให้บริการเฉพาะบุคคลที่มีชื่อตรงตามที่จองมาเท่านั้น',

            // Contact Page
            contact_title: 'ติดต่อฝ่ายสนับสนุน',
            contact_subtitle: 'หากมีปัญหาหรือข้อสงสัย สามารถติดต่อมาที่นี่ได้',
            contact_name: 'ชื่อ-นามสกุล',
            contact_email: 'อีเมล',
            contact_phone: 'เบอร์โทรศัพท์',
            contact_subject: 'หัวข้อ',
            contact_message: 'ข้อความ',
            contact_send: 'ส่งข้อความ',
            contact_success: 'ส่งข้อความสำเร็จ เราจะตอบกลับโดยเร็วที่สุด',

            // Privacy Page
            privacy_title: 'นโยบายความเป็นส่วนตัว',
            privacy_last_updated: 'อัปเดตล่าสุด: 1 มกราคม 2568',
            privacy_intro: 'เราให้ความสำคัญกับความเป็นส่วนตัวของข้อมูลส่วนบุคคลของท่าน...',

            // Manual Page
            manual_title: 'คู่มือการใช้งาน',
            manual_step1: 'ขั้นตอนที่ 1: เข้าสู่ระบบจองคิว',
            manual_step2: 'ขั้นตอนที่ 2: เลือกหน่วยบริการและประเภทงาน',
            manual_step3: 'ขั้นตอนที่ 3: เลือกวันที่และเวลาจอง',
            manual_step4: 'ขั้นตอนที่ 4: กรอกข้อมูลผู้จอง',
            manual_step5: 'ขั้นตอนที่ 5: ยืนยันและรับรหัสอ้างอิง',
            manual_step6: 'ขั้นตอนที่ 6: พิมพ์ใบจองคิว',
        },
        en: {
            // Header
            login: 'Login (Staff Only)',
            nav_home: 'Home',
            nav_booking: 'Book Queue',
            nav_manage: 'Manage Queue',
            nav_survey: 'Satisfaction Survey',

            // Hero
            hero_title: 'Online Queue Booking System',
            hero_subtitle: 'Department of Health Service Support',
            hero_desc: 'Book, cancel, reschedule, and print queue tickets online - convenient, fast, and secure',
            btn_book_now: 'Book Now',
            btn_manage_booking: 'Manage My Queue',

            // How it works
            how_it_works: 'How to Book',
            step1_title: 'Select Service Unit & Type',
            step1_desc: 'Choose the organization and service type you need, then click "Next"',
            step2_title: 'Select Date & Time',
            step2_desc: 'Available slots show as green "Available" buttons - click to select',
            step3_title: 'Enter Booking Details',
            step3_desc: '13-digit ID card, name, organization, phone, email, then click "Confirm Booking"',
            step4_title: 'Get Reference Code & Print',
            step4_desc: 'System generates a 6-digit reference code for reschedule/cancel/print (use with ID card)',

            // Services
            service_categories: 'Service Categories',
            svc_hospital: 'Hospitals',
            svc_hospital_desc: 'Book public health services at hospitals nationwide',
            svc_medical8: 'Medical Practice License (8 Fields)',
            svc_medical8_desc: 'Book medical practice license services',
            svc_medical3: 'Medical Practice License (3 Fields)',
            svc_medical3_desc: 'Book 3-field medical practice license services',
            svc_advertising: 'Hospital Advertising License',
            svc_advertising_desc: 'Book hospital advertising permit services',
            svc_ivf: 'IVF Technology',
            svc_ivf_desc: 'Book assisted reproductive technology services',
            svc_healthbiz: 'Health Business',
            svc_healthbiz_desc: 'Spa, massage therapists, spa operators',

            // Terms
            terms_title: 'Terms & Conditions',
            rule1_title: '1. Advance Booking',
            rule1_desc: 'Book up to 7 working days in advance (excl. Sat, Sun, holidays)',
            rule2_title: '2. Queue Limit',
            rule2_desc: 'Maximum 1 queue per person in advance',
            rule3_title: '3. Service Per Queue',
            rule3_desc: '1 queue = 1 service (business/hospital)',
            rule4_title: '4. Rescheduling',
            rule4_desc: 'Must reschedule at least 1 day before, up to 7 days ahead',
            rule5_title: '5. Arrival Time',
            rule5_desc: 'Arrive 10 min before booked time. Late >10 min = forfeited queue',
            rule6_title: '6. Additional Conditions',
            rule6_desc: 'Service only for the named person. No proxy allowed.',
            view_all_terms: 'View All Terms (6.1 - 7)',
            rule61_title: '6.1',
            rule61_desc: 'Service only for the person named in the booking. No proxy or representative allowed.',
            rule62_title: '6.2',
            rule62_desc: 'Estimated 20 min per queue. May vary due to unforeseen circumstances (network, power outage).',
            rule63_title: '6.3',
            rule63_desc: 'Staff may cancel service and issue new queue ticket if documents incomplete.',
            rule64_title: '6.4',
            rule64_desc: 'Staff discretion is final in exceptional cases.',
            rule7_title: '7.',
            rule7_desc: 'Present queue ticket for ID verification at the designated service point.',

            // Quick Access
            quick_access: 'Quick Access',
            quick_book: 'New Booking',
            quick_book_desc: 'Select service, date, time and enter details',
            quick_manage: 'Cancel/Reschedule/Print',
            quick_manage_desc: 'Enter 13-digit ID and 6-digit reference code',
            quick_survey: 'Satisfaction Survey',
            quick_survey_desc: 'Rate and provide feedback on services',
            quick_faq: 'FAQ',
            quick_faq_desc: 'Common questions about queue booking',

            // Announcement
            ann_title: 'Announcement',
            ann_desc: 'System maintenance every Sat-Sun 02:00-04:00. Apologies for inconvenience.',

            // Footer
            footer_contact: 'Contact Us',
            footer_phone: 'Tel. 0-2590-1000',
            footer_email: 'support@hss.moph.go.th',
            footer_links: 'Related Links',
            link_moph: 'Ministry of Public Health',
            link_hss: 'Dept. of Health Service Support',
            link_mophconnect: 'MOPH Connect',
            link_privacy: 'Privacy Policy',
            footer_support: 'Support',
            link_faq: 'FAQ',
            link_contact: 'Contact Support',
            link_manual: 'User Manual',
            copyright: '© 2025 Dept. of Health Service Support, Ministry of Public Health. All rights reserved.',
            version: 'Version 1.0.0',

            // Common
            loading: 'Loading...',
            save: 'Save',
            cancel: 'Cancel',
            confirm: 'Confirm',
            close: 'Close',
            back: 'Back',
            next: 'Next',
            previous: 'Previous',
            submit: 'Submit',
            reset: 'Reset',
            search: 'Search',
            print: 'Print',
            download: 'Download',
            edit: 'Edit',
            delete: 'Delete',
            view: 'View Details',
            select: 'Select',
            required: 'Required',
            optional: 'Optional',
            yes: 'Yes',
            no: 'No',
            ok: 'OK',
            error: 'Error',
            success: 'Success',
            warning: 'Warning',
            info: 'Info',

            // Booking Page
            booking_title: 'Online Queue Booking',
            booking_subtitle: 'Select service unit, type, date and time',
            step_service: 'Select Service',
            step_datetime: 'Date & Time',
            step_details: 'Your Details',
            step_confirm: 'Confirm',
            select_organization: 'Select Service Unit',
            select_service_type: 'Select Service Type',
            select_date: 'Select Date',
            select_time: 'Select Time',
            org_placeholder: '-- Select Service Unit --',
            service_placeholder: '-- Select Service Type --',
            id_card_label: '13-digit ID Card Number',
            id_card_placeholder: 'Enter 13-digit ID card number',
            first_name_label: 'First Name',
            first_name_placeholder: 'Enter first name',
            last_name_label: 'Last Name',
            last_name_placeholder: 'Enter last name',
            organization_label: 'Organization/Affiliation',
            organization_placeholder: 'Enter organization/affiliation',
            phone_label: 'Contact Phone',
            phone_placeholder: '08xxxxxxxx',
            email_label: 'Email',
            email_placeholder: 'example@email.com',
            terms_agree: 'I agree to the Terms and Conditions',
            booking_summary: 'Booking Summary',
            ref_code: 'Reference Code',
            booking_success: 'Booking Successful!',
            booking_ref_msg: 'Your reference code is',
            keep_ref: 'Please save this code for reschedule, cancel, or print ticket',
            print_ticket: 'Print Ticket',
            back_home: 'Back to Home',

            // Manage Page
            manage_title: 'Manage My Queue',
            manage_subtitle: 'Cancel, Reschedule, Print Ticket',
            id_card_manage: '13-digit ID Card',
            ref_code_manage: '6-digit Reference Code',
            search_booking: 'Search Booking',
            no_booking_found: 'No booking found. Please check your ID and reference code.',
            booking_info: 'Booking Information',
            booking_status: 'Status',
            status_waiting: 'Waiting',
            status_served: 'Served',
            status_cancelled: 'Cancelled',
            status_rescheduled: 'Rescheduled',
            action_cancel: 'Cancel Queue',
            action_reschedule: 'Reschedule',
            action_print: 'Print Ticket',
            confirm_cancel: 'Are you sure you want to cancel this queue? This cannot be undone.',
            cancel_success: 'Queue cancelled successfully',
            reschedule_title: 'Reschedule Queue',
            reschedule_select_date: 'Select New Date',
            reschedule_select_time: 'Select New Time',
            reschedule_success: 'Queue rescheduled successfully',

            // Survey Page
            survey_title: 'Satisfaction Survey',
            survey_subtitle: 'Rate our service to help us improve',
            rating_overall: 'Overall Satisfaction',
            rating_staff: 'Staff Service',
            rating_facility: 'Facilities',
            rating_time: 'Time Accuracy',
            rating_process: 'Service Process',
            comment_label: 'Additional Comments',
            comment_placeholder: 'Write your feedback here...',
            submit_survey: 'Submit Survey',
            survey_thanks: 'Thank you for your feedback!',

            // Login Page
            login_title: 'Staff Login',
            login_subtitle: 'Please login to access management menu',
            username_label: 'Username',
            password_label: 'Password',
            remember_me: 'Remember me',
            forgot_password: 'Forgot password?',
            login_btn: 'Login',
            login_error: 'Invalid username or password',

            // FAQ Page
            faq_title: 'FAQ',
            faq_search: 'Search questions...',
            faq_q1: 'How many days in advance can I book?',
            faq_a1: 'Up to 7 working days in advance (excluding weekends and holidays)',
            faq_q2: 'How many queues per person?',
            faq_a2: 'Maximum 1 queue per person in advance',
            faq_q3: 'What if I forget my reference code?',
            faq_a3: 'If you forget the reference code, data cannot be retrieved. Please book a new queue.',
            faq_q4: 'What if I am 10 minutes late?',
            faq_a4: 'Late >10 minutes = forfeited queue. Must get a new ticket at the service unit.',
            faq_q5: 'Can someone else go on my behalf?',
            faq_a5: 'No. Service only for the person named in the booking.',

            // Contact Page
            contact_title: 'Contact Support',
            contact_subtitle: 'Having issues or questions? Contact us here.',
            contact_name: 'Full Name',
            contact_email: 'Email',
            contact_phone: 'Phone',
            contact_subject: 'Subject',
            contact_message: 'Message',
            contact_send: 'Send Message',
            contact_success: 'Message sent successfully. We will reply as soon as possible.',

            // Privacy Page
            privacy_title: 'Privacy Policy',
            privacy_last_updated: 'Last updated: January 1, 2025',
            privacy_intro: 'We value your privacy and personal data protection...',

            // Manual Page
            manual_title: 'User Manual',
            manual_step1: 'Step 1: Access Queue Booking',
            manual_step2: 'Step 2: Select Service Unit & Type',
            manual_step3: 'Step 3: Select Date & Time',
            manual_step4: 'Step 4: Enter Booker Details',
            manual_step5: 'Step 5: Confirm & Get Reference',
            manual_step6: 'Step 6: Print Queue Ticket',
        }
    },

    init() {
        const savedLang = localStorage.getItem('moph-lang') || 'th';
        this.setLang(savedLang);
        this.bindLangSwitcher();
    },

    setLang(lang) {
        if (!this.translations[lang]) lang = 'th';
        this.currentLang = lang;
        localStorage.setItem('moph-lang', lang);
        document.documentElement.lang = lang;
        this.updatePageContent();
        this.updateLangSwitcher();
    },

    updateLangSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
        });
    },

    bindLangSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => this.setLang(btn.dataset.lang));
        });
    },

    t(key) {
        return this.translations[this.currentLang][key] || this.translations.th[key] || key;
    },

    updatePageContent() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const translation = this.t(key);
            if (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'email' || el.type === 'password' || el.type === 'search')) {
                if (el.placeholder) el.placeholder = translation;
            } else {
                el.textContent = translation;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            el.placeholder = this.t(key);
        });

        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.dataset.i18nTitle;
            el.title = this.t(key);
        });
    }
};

// Auto-init when DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => i18n.init());
} else {
    i18n.init();
}

// Export for use in other scripts
window.i18n = i18n;