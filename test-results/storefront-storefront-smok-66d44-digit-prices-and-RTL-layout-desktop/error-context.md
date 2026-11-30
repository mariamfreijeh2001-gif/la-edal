# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: storefront.spec.ts >> storefront smoke >> arabic product page shows Latin-digit prices and RTL layout
- Location: tests/e2e/storefront.spec.ts:49:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: Test timeout of 60000ms exceeded.
Call log:
  - navigating to "http://localhost:3000/ar/shop", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "الانتقال إلى المحتوى" [ref=e3] [cursor=pointer]:
      - /url: "#main"
    - paragraph [ref=e5]: اكتشفي عالم لا إيدل — أناقة خالدة بانتظارك.
    - banner [ref=e6]:
      - generic [ref=e7]:
        - navigation "التنقّل الرئيسي" [ref=e9]:
          - link "أحدث التصاميم" [ref=e10] [cursor=pointer]:
            - /url: /ar/new-arrivals
          - button "الفساتين" [ref=e12]
          - button "المجموعات" [ref=e16]
          - link "قصّتنا" [ref=e19] [cursor=pointer]:
            - /url: /ar/about
        - link "LA EDEL — home" [ref=e20] [cursor=pointer]:
          - /url: /ar
          - img "LA EDEL" [ref=e21]
        - generic [ref=e22]:
          - link "Switch to English" [ref=e23] [cursor=pointer]:
            - /url: /en/shop
            - text: English
          - generic "ر.ق" [ref=e24]
          - button "البحث" [ref=e25]
          - link "حسابي" [ref=e29] [cursor=pointer]:
            - /url: /ar/account
          - link "المفضّلة" [ref=e33] [cursor=pointer]:
            - /url: /ar/wishlist
          - button "حقيبة التسوّق" [ref=e36]
    - main [ref=e40]:
      - generic [ref=e41]:
        - generic [ref=e43]:
          - navigation "Breadcrumb" [ref=e44]:
            - list [ref=e45]:
              - listitem [ref=e46]:
                - link "الرئيسية" [ref=e47] [cursor=pointer]:
                  - /url: /ar
              - listitem [ref=e48]:
                - generic [ref=e51]: تسوّقي كلّ الفساتين
          - generic [ref=e52]:
            - paragraph [ref=e53]: المجموعة
            - heading "تسوّقي كلّ الفساتين" [level=1] [ref=e54]
            - paragraph [ref=e55]: "كلّ فساتين لا إيدل في مكان واحد: فساتين نسائية في قطر، من فساتين السهرة والمناسبات إلى فساتين الميدي والنهار، مع التوصيل إلى كلّ أنحاء قطر (المناطق والمدد قيد التأكيد)."
        - generic [ref=e56]:
          - generic [ref=e57]:
            - paragraph [ref=e58]: 12 فستانًا
            - generic [ref=e59]:
              - button [aria-hidden]
              - generic [ref=e60]:
                - generic [ref=e61]: ترتيب حسب
                - combobox "ترتيب حسب" [ref=e62] [cursor=pointer]:
                  - option "المميّز" [selected]
                  - option "الأحدث"
                  - 'option "السعر: من الأقل إلى الأعلى"'
                  - 'option "السعر: من الأعلى إلى الأقل"'
          - generic [ref=e63]:
            - complementary [ref=e64]:
              - generic [ref=e65]:
                - heading "التصفية" [level=2] [ref=e67]
                - generic [ref=e68]:
                  - group "الفئة" [ref=e69]:
                    - generic [ref=e71] [cursor=pointer]:
                      - checkbox "فساتين السهرة" [ref=e72]
                      - text: فساتين السهرة
                    - generic [ref=e74] [cursor=pointer]:
                      - checkbox "فساتين المناسبات" [ref=e75]
                      - text: فساتين المناسبات
                    - generic [ref=e77] [cursor=pointer]:
                      - checkbox "أناقة كلّ يوم" [ref=e78]
                      - text: أناقة كلّ يوم
                  - group "المقاس" [ref=e80]:
                    - generic [ref=e82]:
                      - button "S" [ref=e83]
                      - button "M" [ref=e84]
                      - button "L" [ref=e85]
                  - group "اللون" [ref=e86]:
                    - generic [ref=e88] [cursor=pointer]:
                      - checkbox "أخضر زمرّدي" [ref=e89]
                      - text: أخضر زمرّدي
                    - generic [ref=e92] [cursor=pointer]:
                      - checkbox "أزرق ليلي" [ref=e93]
                      - text: أزرق ليلي
                    - generic [ref=e96] [cursor=pointer]:
                      - checkbox "بوردو" [ref=e97]
                      - text: بوردو
                    - generic [ref=e100] [cursor=pointer]:
                      - checkbox "شامبانيا" [ref=e101]
                      - text: شامبانيا
                    - generic [ref=e104] [cursor=pointer]:
                      - checkbox "أسود" [ref=e105]
                      - text: أسود
                    - generic [ref=e108] [cursor=pointer]:
                      - checkbox "وردي باهت" [ref=e109]
                      - text: وردي باهت
                    - generic [ref=e112] [cursor=pointer]:
                      - checkbox "عاجي" [ref=e113]
                      - text: عاجي
                    - generic [ref=e116] [cursor=pointer]:
                      - checkbox "بيج رملي" [ref=e117]
                      - text: بيج رملي
                    - generic [ref=e120] [cursor=pointer]:
                      - checkbox "ذهبي ناعم" [ref=e121]
                      - text: ذهبي ناعم
                    - generic [ref=e124] [cursor=pointer]:
                      - checkbox "أخضر زيتوني" [ref=e125]
                      - text: أخضر زيتوني
                    - generic [ref=e128] [cursor=pointer]:
                      - checkbox "أبيض لؤلؤي" [ref=e129]
                      - text: أبيض لؤلؤي
                    - generic [ref=e132] [cursor=pointer]:
                      - checkbox "بنّي شوكولاتة" [ref=e133]
                      - text: بنّي شوكولاتة
                  - group "السعر" [ref=e136]:
                    - generic [ref=e138]:
                      - button "حتى 150 ر.ق" [ref=e139]
                      - button "حتى 100 ر.ق" [ref=e140]
            - generic [ref=e141]:
              - heading "12 فستانًا" [level=2] [ref=e142]
              - generic [ref=e143]:
                - article [ref=e144]:
                  - link "فستان إيلودي بلون أخضر زمرّدي، إطلالة أمامية كاملة (صورة تجريبية) فستان إيلودي بلون أخضر زمرّدي — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان إيلودي اللون أخضر زمرّدي · 3 ألوان 100 ر.ق" [ref=e145] [cursor=pointer]:
                    - /url: /ar/products/elodie-dress
                    - generic [ref=e146]:
                      - img "فستان إيلودي بلون أخضر زمرّدي، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e147]
                      - img "فستان إيلودي بلون أخضر زمرّدي — تفاصيل الصدر وفتحة العنق" [ref=e148]
                      - generic [ref=e149]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e152]
                      - button "عرض سريع" [ref=e155]
                    - generic [ref=e156]:
                      - generic [ref=e157]:
                        - heading "فستان إيلودي" [level=3] [ref=e158]
                        - generic [ref=e159]:
                          - group "اللون" [ref=e160]:
                            - button "أخضر زمرّدي" [pressed] [ref=e161]
                            - button "أزرق ليلي" [ref=e163]
                            - button "بوردو" [ref=e165]
                          - generic [ref=e167]: أخضر زمرّدي
                          - generic [ref=e168]: · 3 ألوان
                      - paragraph [ref=e169]: 100 ر.ق
                - article [ref=e170]:
                  - link "فستان أميلي بلون شامبانيا، إطلالة أمامية كاملة (صورة تجريبية) فستان أميلي بلون شامبانيا — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان أميلي اللون شامبانيا 100 ر.ق" [ref=e171] [cursor=pointer]:
                    - /url: /ar/products/amelie-dress
                    - generic [ref=e172]:
                      - img "فستان أميلي بلون شامبانيا، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e173]
                      - img "فستان أميلي بلون شامبانيا — تفاصيل الصدر وفتحة العنق" [ref=e174]
                      - generic [ref=e175]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e178]
                      - button "عرض سريع" [ref=e181]
                    - generic [ref=e182]:
                      - generic [ref=e183]:
                        - heading "فستان أميلي" [level=3] [ref=e184]
                        - generic [ref=e185]:
                          - group "اللون" [ref=e186]:
                            - button "شامبانيا" [pressed] [ref=e187]
                          - generic [ref=e189]: شامبانيا
                      - paragraph [ref=e190]: 100 ر.ق
                - article [ref=e191]:
                  - link "فستان فيكتوريا بلون أسود، إطلالة أمامية كاملة (صورة تجريبية) فستان فيكتوريا بلون أسود — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان فيكتوريا اللون أسود 100 ر.ق" [ref=e192] [cursor=pointer]:
                    - /url: /ar/products/victoria-dress
                    - generic [ref=e193]:
                      - img "فستان فيكتوريا بلون أسود، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e194]
                      - img "فستان فيكتوريا بلون أسود — تفاصيل الصدر وفتحة العنق" [ref=e195]
                      - generic [ref=e196]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e199]
                      - button "عرض سريع" [ref=e202]
                    - generic [ref=e203]:
                      - generic [ref=e204]:
                        - heading "فستان فيكتوريا" [level=3] [ref=e205]
                        - generic [ref=e206]:
                          - group "اللون" [ref=e207]:
                            - button "أسود" [pressed] [ref=e208]
                          - generic [ref=e210]: أسود
                      - paragraph [ref=e211]: 100 ر.ق
                - article [ref=e212]:
                  - link "فستان روزالي بلون وردي باهت، إطلالة أمامية كاملة (صورة تجريبية) فستان روزالي بلون وردي باهت — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان روزالي اللون وردي باهت 100 ر.ق" [ref=e213] [cursor=pointer]:
                    - /url: /ar/products/rosalie-dress
                    - generic [ref=e214]:
                      - img "فستان روزالي بلون وردي باهت، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e215]
                      - img "فستان روزالي بلون وردي باهت — تفاصيل الصدر وفتحة العنق" [ref=e216]
                      - generic [ref=e217]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e220]
                      - button "عرض سريع" [ref=e223]
                    - generic [ref=e224]:
                      - generic [ref=e225]:
                        - heading "فستان روزالي" [level=3] [ref=e226]
                        - generic [ref=e227]:
                          - group "اللون" [ref=e228]:
                            - button "وردي باهت" [pressed] [ref=e229]
                          - generic [ref=e231]: وردي باهت
                      - paragraph [ref=e232]: 100 ر.ق
                - article [ref=e233]:
                  - link "فستان سيليست بلون أزرق ليلي، إطلالة أمامية كاملة (صورة تجريبية) فستان سيليست بلون أزرق ليلي — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان سيليست اللون أزرق ليلي · 3 ألوان 100 ر.ق" [ref=e234] [cursor=pointer]:
                    - /url: /ar/products/celeste-dress
                    - generic [ref=e235]:
                      - img "فستان سيليست بلون أزرق ليلي، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e236]
                      - img "فستان سيليست بلون أزرق ليلي — تفاصيل الصدر وفتحة العنق" [ref=e237]
                      - generic [ref=e238]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e241]
                      - button "عرض سريع" [ref=e244]
                    - generic [ref=e245]:
                      - generic [ref=e246]:
                        - heading "فستان سيليست" [level=3] [ref=e247]
                        - generic [ref=e248]:
                          - group "اللون" [ref=e249]:
                            - button "أزرق ليلي" [pressed] [ref=e250]
                            - button "أخضر زمرّدي" [ref=e252]
                            - button "بوردو" [ref=e254]
                          - generic [ref=e256]: أزرق ليلي
                          - generic [ref=e257]: · 3 ألوان
                      - paragraph [ref=e258]: 100 ر.ق
                - article [ref=e259]:
                  - link "فستان إيزابيل بلون عاجي، إطلالة أمامية كاملة (صورة تجريبية) فستان إيزابيل بلون عاجي — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان إيزابيل اللون عاجي 100 ر.ق" [ref=e260] [cursor=pointer]:
                    - /url: /ar/products/isabelle-dress
                    - generic [ref=e261]:
                      - img "فستان إيزابيل بلون عاجي، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e262]
                      - img "فستان إيزابيل بلون عاجي — تفاصيل الصدر وفتحة العنق" [ref=e263]
                      - generic [ref=e264]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e267]
                      - button "عرض سريع" [ref=e270]
                    - generic [ref=e271]:
                      - generic [ref=e272]:
                        - heading "فستان إيزابيل" [level=3] [ref=e273]
                        - generic [ref=e274]:
                          - group "اللون" [ref=e275]:
                            - button "عاجي" [pressed] [ref=e276]
                          - generic [ref=e278]: عاجي
                      - paragraph [ref=e279]: 100 ر.ق
                - article [ref=e280]:
                  - link "فستان فالنتينا بلون بوردو، إطلالة أمامية كاملة (صورة تجريبية) فستان فالنتينا بلون بوردو — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان فالنتينا اللون بوردو · 3 ألوان 100 ر.ق" [ref=e281] [cursor=pointer]:
                    - /url: /ar/products/valentina-dress
                    - generic [ref=e282]:
                      - img "فستان فالنتينا بلون بوردو، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e283]
                      - img "فستان فالنتينا بلون بوردو — تفاصيل الصدر وفتحة العنق" [ref=e284]
                      - generic [ref=e285]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e288]
                      - button "عرض سريع" [ref=e291]
                    - generic [ref=e292]:
                      - generic [ref=e293]:
                        - heading "فستان فالنتينا" [level=3] [ref=e294]
                        - generic [ref=e295]:
                          - group "اللون" [ref=e296]:
                            - button "بوردو" [pressed] [ref=e297]
                            - button "أخضر زمرّدي" [ref=e299]
                            - button "أزرق ليلي" [ref=e301]
                          - generic [ref=e303]: بوردو
                          - generic [ref=e304]: · 3 ألوان
                      - paragraph [ref=e305]: 100 ر.ق
                - article [ref=e306]:
                  - link "فستان صوفيا بلون بيج رملي، إطلالة أمامية كاملة (صورة تجريبية) فستان صوفيا بلون بيج رملي — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان صوفيا اللون بيج رملي 100 ر.ق" [ref=e307] [cursor=pointer]:
                    - /url: /ar/products/sofia-dress
                    - generic [ref=e308]:
                      - img "فستان صوفيا بلون بيج رملي، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e309]
                      - img "فستان صوفيا بلون بيج رملي — تفاصيل الصدر وفتحة العنق" [ref=e310]
                      - generic [ref=e311]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e314]
                      - button "عرض سريع" [ref=e317]
                    - generic [ref=e318]:
                      - generic [ref=e319]:
                        - heading "فستان صوفيا" [level=3] [ref=e320]
                        - generic [ref=e321]:
                          - group "اللون" [ref=e322]:
                            - button "بيج رملي" [pressed] [ref=e323]
                          - generic [ref=e325]: بيج رملي
                      - paragraph [ref=e326]: 100 ر.ق
                - article [ref=e327]:
                  - link "فستان أورورا بلون ذهبي ناعم، إطلالة أمامية كاملة (صورة تجريبية) فستان أورورا بلون ذهبي ناعم — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان أورورا اللون ذهبي ناعم 100 ر.ق" [ref=e328] [cursor=pointer]:
                    - /url: /ar/products/aurora-dress
                    - generic [ref=e329]:
                      - img "فستان أورورا بلون ذهبي ناعم، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e330]
                      - img "فستان أورورا بلون ذهبي ناعم — تفاصيل الصدر وفتحة العنق" [ref=e331]
                      - generic [ref=e332]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e335]
                      - button "عرض سريع" [ref=e338]
                    - generic [ref=e339]:
                      - generic [ref=e340]:
                        - heading "فستان أورورا" [level=3] [ref=e341]
                        - generic [ref=e342]:
                          - group "اللون" [ref=e343]:
                            - button "ذهبي ناعم" [pressed] [ref=e344]
                          - generic [ref=e346]: ذهبي ناعم
                      - paragraph [ref=e347]: 100 ر.ق
                - article [ref=e348]:
                  - link "فستان كاميل بلون أخضر زيتوني، إطلالة أمامية كاملة (صورة تجريبية) فستان كاميل بلون أخضر زيتوني — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان كاميل اللون أخضر زيتوني 100 ر.ق" [ref=e349] [cursor=pointer]:
                    - /url: /ar/products/camille-dress
                    - generic [ref=e350]:
                      - img "فستان كاميل بلون أخضر زيتوني، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e351]
                      - img "فستان كاميل بلون أخضر زيتوني — تفاصيل الصدر وفتحة العنق" [ref=e352]
                      - generic [ref=e353]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e356]
                      - button "عرض سريع" [ref=e359]
                    - generic [ref=e360]:
                      - generic [ref=e361]:
                        - heading "فستان كاميل" [level=3] [ref=e362]
                        - generic [ref=e363]:
                          - group "اللون" [ref=e364]:
                            - button "أخضر زيتوني" [pressed] [ref=e365]
                          - generic [ref=e367]: أخضر زيتوني
                      - paragraph [ref=e368]: 100 ر.ق
                - article [ref=e369]:
                  - link "فستان فلورنس بلون أبيض لؤلؤي، إطلالة أمامية كاملة (صورة تجريبية) فستان فلورنس بلون أبيض لؤلؤي — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان فلورنس اللون أبيض لؤلؤي 100 ر.ق" [ref=e370] [cursor=pointer]:
                    - /url: /ar/products/florence-dress
                    - generic [ref=e371]:
                      - img "فستان فلورنس بلون أبيض لؤلؤي، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e372]
                      - img "فستان فلورنس بلون أبيض لؤلؤي — تفاصيل الصدر وفتحة العنق" [ref=e373]
                      - generic [ref=e374]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e377]
                      - button "عرض سريع" [ref=e380]
                    - generic [ref=e381]:
                      - generic [ref=e382]:
                        - heading "فستان فلورنس" [level=3] [ref=e383]
                        - generic [ref=e384]:
                          - group "اللون" [ref=e385]:
                            - button "أبيض لؤلؤي" [pressed] [ref=e386]
                          - generic [ref=e388]: أبيض لؤلؤي
                      - paragraph [ref=e389]: 100 ر.ق
                - article [ref=e390]:
                  - link "فستان مارغو بلون بنّي شوكولاتة، إطلالة أمامية كاملة (صورة تجريبية) فستان مارغو بلون بنّي شوكولاتة — تفاصيل الصدر وفتحة العنق جديد أضيفي إلى المفضّلة عرض سريع فستان مارغو اللون بنّي شوكولاتة 100 ر.ق" [ref=e391] [cursor=pointer]:
                    - /url: /ar/products/margot-dress
                    - generic [ref=e392]:
                      - img "فستان مارغو بلون بنّي شوكولاتة، إطلالة أمامية كاملة (صورة تجريبية)" [ref=e393]
                      - img "فستان مارغو بلون بنّي شوكولاتة — تفاصيل الصدر وفتحة العنق" [ref=e394]
                      - generic [ref=e395]: جديد
                      - button "أضيفي إلى المفضّلة" [ref=e398]
                      - button "عرض سريع" [ref=e401]
                    - generic [ref=e402]:
                      - generic [ref=e403]:
                        - heading "فستان مارغو" [level=3] [ref=e404]
                        - generic [ref=e405]:
                          - group "اللون" [ref=e406]:
                            - button "بنّي شوكولاتة" [pressed] [ref=e407]
                          - generic [ref=e409]: بنّي شوكولاتة
                      - paragraph [ref=e410]: 100 ر.ق
    - contentinfo [ref=e411]:
      - generic [ref=e413]:
        - generic [ref=e414]:
          - generic [ref=e415]:
            - img "LA EDEL" [ref=e416]
            - paragraph [ref=e417]: أنوثة خالدة. رقيّ معاصر. الأناقة في كلّ تفصيل.
          - generic [ref=e418]:
            - heading "اكتشفي" [level=3] [ref=e419]
            - list [ref=e420]:
              - listitem [ref=e421]:
                - link "أحدث التصاميم" [ref=e422] [cursor=pointer]:
                  - /url: /ar/new-arrivals
              - listitem [ref=e423]:
                - link "تسوّقي الكلّ" [ref=e424] [cursor=pointer]:
                  - /url: /ar/shop
              - listitem [ref=e425]:
                - link "فساتين السهرة" [ref=e426] [cursor=pointer]:
                  - /url: /ar/evening-dresses
              - listitem [ref=e427]:
                - link "فساتين المناسبات" [ref=e428] [cursor=pointer]:
                  - /url: /ar/occasion-dresses
              - listitem [ref=e429]:
                - link "أناقة كلّ يوم" [ref=e430] [cursor=pointer]:
                  - /url: /ar/everyday-elegance
          - generic [ref=e431]:
            - heading "خدمة العملاء" [level=3] [ref=e432]
            - list [ref=e433]:
              - listitem [ref=e434]:
                - link "تواصلي معنا" [ref=e435] [cursor=pointer]:
                  - /url: /ar/contact
              - listitem [ref=e436]:
                - link "دليل المقاسات" [ref=e437] [cursor=pointer]:
                  - /url: /ar/size-guide
              - listitem [ref=e438]:
                - link "الشحن والتوصيل" [ref=e439] [cursor=pointer]:
                  - /url: /ar/shipping
              - listitem [ref=e440]:
                - link "الاستبدال والإرجاع" [ref=e441] [cursor=pointer]:
                  - /url: /ar/returns
              - listitem [ref=e442]:
                - link "الأسئلة الشائعة" [ref=e443] [cursor=pointer]:
                  - /url: /ar/faq
          - generic [ref=e444]:
            - heading "عالم لا إيدل" [level=3] [ref=e445]
            - list [ref=e446]:
              - listitem [ref=e447]:
                - link "قصّتنا" [ref=e448] [cursor=pointer]:
                  - /url: /ar/about
              - listitem [ref=e449]:
                - link "التغليف المميّز" [ref=e450] [cursor=pointer]:
                  - /url: /ar/experience
          - generic [ref=e451]:
            - heading "قانوني" [level=3] [ref=e452]
            - list [ref=e453]:
              - listitem [ref=e454]:
                - link "سياسة الخصوصية" [ref=e455] [cursor=pointer]:
                  - /url: /ar/privacy
              - listitem [ref=e456]:
                - link "الشروط والأحكام" [ref=e457] [cursor=pointer]:
                  - /url: /ar/terms
        - generic [ref=e458]:
          - paragraph [ref=e459]: حقوق النشر © 2026 لا إيدل. جميع الحقوق محفوظة.
          - paragraph [ref=e460]: متجر تجريبي — منتجات نموذجية وأسعار اختبارية.
  - alert [ref=e461]
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | test.describe("storefront smoke", () => {
  4  |   test("home renders both locales with the expected direction", async ({ page }) => {
  5  |     await page.goto("/en");
  6  |     await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  7  |     await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  8  |     await page.goto("/ar");
  9  |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  10 |   });
  11 | 
  12 |   test("unknown slugs return 404", async ({ request }) => {
  13 |     expect((await request.get("/en/products/does-not-exist")).status()).toBe(404);
  14 |     expect((await request.get("/en/not-a-category")).status()).toBe(404);
  15 |   });
  16 | 
  17 |   test("size and colour selection gate add-to-bag, then checkout creates a test order", async ({ page }) => {
  18 |     await page.goto("/en/shop");
  19 |     await page.locator('a[href^="/en/products/"]').first().click();
  20 |     await expect(page).toHaveURL(/\/en\/products\//);
  21 |     await page.getByRole("button", { name: "Add to Bag", exact: true }).click();
  22 |     await expect(page.getByText("Please select a size")).toBeVisible();
  23 |     // First size still in stock for the default colour (the demo store keeps stock across test runs).
  24 |     await page.getByRole("radiogroup", { name: "Size" }).locator("button:not([disabled])").first().click();
  25 |     await page.getByRole("button", { name: "Add to Bag", exact: true }).click();
  26 |     await expect(page.getByRole("dialog", { name: /bag/i })).toBeVisible();
  27 |     await page.getByRole("dialog", { name: /bag/i }).getByRole("link", { name: /checkout/i }).click();
  28 |     await expect(page).toHaveURL(/\/en\/checkout/);
  29 | 
  30 |     await page.locator("#co-email").fill("test@example.com");
  31 |     await page.locator("#co-fullName").fill("Test Customer");
  32 |     await page.locator("#co-phone").fill("55555555");
  33 |     await page.locator("#co-area").fill("West Bay");
  34 |     await page.locator("#co-street").fill("Street 1");
  35 |     await page.locator("#co-building").fill("Tower 2");
  36 |     await page.locator("#co-giftNote").fill("With love");
  37 |     // Regression: choosing a delivery/payment option after typing must not reset typed fields.
  38 |     const radios = page.getByRole("radio");
  39 |     const n = await radios.count();
  40 |     for (let i = 0; i < n; i++) if (await radios.nth(i).isEnabled()) { await radios.nth(i).check(); }
  41 |     await expect(page.locator("#co-fullName")).toHaveValue("Test Customer");
  42 | 
  43 |     await page.getByRole("button", { name: /place order/i }).click();
  44 |     await expect(page).toHaveURL(/\/en\/order-confirmation\/LE-/, { timeout: 30_000 });
  45 |     await expect(page.getByText(/LE-[A-Z2-9]{6}/)).toBeVisible();
  46 |     await expect(page.getByText("With love")).toBeVisible();
  47 |   });
  48 | 
  49 |   test("arabic product page shows Latin-digit prices and RTL layout", async ({ page }) => {
> 50 |     await page.goto("/ar/shop");
     |                ^ Error: page.goto: Test timeout of 60000ms exceeded.
  51 |     await page.locator('a[href^="/ar/products/"]').first().click();
  52 |     await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  53 |     await expect(page.getByText(/\d+\s*ر\.ق/).first()).toBeVisible();
  54 |   });
  55 | });
  56 | 
```