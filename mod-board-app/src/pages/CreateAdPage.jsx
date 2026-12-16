import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Layout } from '../components/Layout/Layout';
import { PromotionCalculator } from '../components/PromotionCalculator/PromotionCalculator';
import { useAdsContext } from '../context/AdsContext';
import { DESCRIPTION_SOFT_LIMIT, validateAdForm } from '../utils/validators';
import styles from './CreateAdPage.module.css';

const GAMES_LIST = [
  "Baldur's Gate 3",
  'Cyberpunk 2077',
  'The Witcher 3',
  'Skyrim SE',
  'Unreal Engine 5',
  'Другая игра',
];

export function CreateAdPage() {
  const { ads, addAd, updateAd } = useAdsContext();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');

  const existingAd = editId ? ads.find((item) => item.id === editId && item.isOwn) : null;

  const [values, setValues] = useState({
    title: '',
    category: "Baldur's Gate 3",
    city: '',
    price: '',
    status: 'active',
    image: '',
    description: '',
  });

  const [promoSelected, setPromoSelected] = useState([]);
  const [promoDays, setPromoDays] = useState(3);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existingAd) {
      setValues({
        title: existingAd.title,
        category: existingAd.category,
        city: existingAd.city,
        price: String(existingAd.price),
        status: existingAd.status,
        image: existingAd.image === '/placeholder.svg' ? '' : existingAd.image,
        description: existingAd.description,
      });
      setPromoSelected(existingAd.promotionOptions?.selected || []);
      setPromoDays(existingAd.promotionOptions?.days || 3);
    }
  }, [existingAd]);

  const handleChange = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) {
      setErrors(validateAdForm(next));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateAdForm(values));
  };

  const handleToggleOption = (optionId) => {
    setPromoSelected((prev) =>
      prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = {
      title: true,
      category: true,
      city: true,
      price: true,
      description: true,
    };
    setTouched(allTouched);

    const validationErrors = validateAdForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      title: values.title.trim(),
      category: values.category,
      city: values.city.trim(),
      price: Number(values.price),
      status: values.status,
      image: values.image.trim(),
      description: values.description.trim(),
      promotionOptions: {
        selected: promoSelected,
        days: Number(promoDays) || 1,
      },
    };

    if (existingAd) {
      updateAd(existingAd.id, payload);
      navigate(`/ad/${existingAd.id}`);
    } else {
      const created = addAd(payload);
      navigate(`/ad/${created.id}`);
    }
  };

  const descLength = values.description.length;
  const isOverSoftLimit = descLength > DESCRIPTION_SOFT_LIMIT;

  return (
    <Layout>
      <div className={styles.wrapper}>
        <h1 className={styles.heading}>
          {existingAd ? 'Редактирование заявки на мод' : 'Подача новой заявки на разработку мода'}
        </h1>

        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="ad-title" className={styles.label}>Название мода *</label>
            <input
              id="ad-title"
              type="text"
              value={values.title}
              onChange={(e) => handleChange('title', e.target.value)}
              onBlur={() => handleBlur('title')}
              aria-invalid={Boolean(touched.title && errors.title)}
              aria-describedby={errors.title ? 'err-title' : undefined}
              placeholder="Например: Новая сюжетная ветка для Новиграда"
              className={touched.title && errors.title ? `${styles.input} ${styles.inputInvalid}` : styles.input}
            />
            {touched.title && errors.title && (
              <p id="err-title" className={styles.errorMsg} role="alert">{errors.title}</p>
            )}
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="ad-category" className={styles.label}>Игра *</label>
              <select
                id="ad-category"
                value={values.category}
                onChange={(e) => handleChange('category', e.target.value)}
                onBlur={() => handleBlur('category')}
                aria-invalid={Boolean(touched.category && errors.category)}
                className={styles.select}
              >
                {GAMES_LIST.map((game) => (
                  <option key={game} value={game}>{game}</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="ad-city" className={styles.label}>Движок / Платформа *</label>
              <input
                id="ad-city"
                type="text"
                value={values.city}
                onChange={(e) => handleChange('city', e.target.value)}
                onBlur={() => handleBlur('city')}
                aria-invalid={Boolean(touched.city && errors.city)}
                aria-describedby={errors.city ? 'err-city' : undefined}
                placeholder="Например: Unreal Engine 5.4"
                className={touched.city && errors.city ? `${styles.input} ${styles.inputInvalid}` : styles.input}
              />
              {touched.city && errors.city && (
                <p id="err-city" className={styles.errorMsg} role="alert">{errors.city}</p>
              )}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="ad-price" className={styles.label}>Целевая сумма сбора (₽) *</label>
              <input
                id="ad-price"
                type="number"
                min="1"
                value={values.price}
                onChange={(e) => handleChange('price', e.target.value)}
                onBlur={() => handleBlur('price')}
                aria-invalid={Boolean(touched.price && errors.price)}
                aria-describedby={errors.price ? 'err-price' : undefined}
                placeholder="25000"
                className={touched.price && errors.price ? `${styles.input} ${styles.inputInvalid}` : styles.input}
              />
              {touched.price && errors.price && (
                <p id="err-price" className={styles.errorMsg} role="alert">{errors.price}</p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="ad-status" className={styles.label}>Статус сбора</label>
              <select
                id="ad-status"
                value={values.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className={styles.select}
              >
                <option value="active">Сбор открыт</option>
                <option value="reserved">В разработке (резерв)</option>
                <option value="archived">Сбор закрыт (архив)</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="ad-image" className={styles.label}>URL скриншота / превью (необязательно)</label>
            <input
              id="ad-image"
              type="url"
              value={values.image}
              onChange={(e) => handleChange('image', e.target.value)}
              placeholder="https://... (если оставить пустым, применится SVG-заглушка)"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="ad-desc" className={styles.label}>Техническое задание и описание мода *</label>
            <textarea
              id="ad-desc"
              rows="4"
              value={values.description}
              onChange={(e) => handleChange('description', e.target.value)}
              onBlur={() => handleBlur('description')}
              aria-invalid={Boolean(touched.description && errors.description)}
              aria-describedby={errors.description ? 'err-desc' : 'desc-counter'}
              placeholder="Опишите, какие механики, квесты или модели будут добавлены..."
              className={touched.description && errors.description ? `${styles.textarea} ${styles.inputInvalid}` : styles.textarea}
            />
            <div className={styles.counterRow}>
              <span id="desc-counter" className={isOverSoftLimit ? styles.counterWarn : undefined}>
                Символов: {descLength} / {DESCRIPTION_SOFT_LIMIT}
                {isOverSoftLimit && ' (превышен рекомендуемый лимит 300 символов)'}
              </span>
            </div>
            {touched.description && errors.description && (
              <p id="err-desc" className={styles.errorMsg} role="alert">{errors.description}</p>
            )}
          </div>

          <PromotionCalculator
            selectedOptions={promoSelected}
            onToggleOption={handleToggleOption}
            days={promoDays}
            onDaysChange={setPromoDays}
          />

          <div className={styles.submitRow}>
            <button type="submit" className={styles.submitBtn}>
              {existingAd ? 'Сохранить изменения' : 'Опубликовать заявку'}
            </button>
            <button type="button" onClick={() => navigate(-1)} className={styles.cancelBtn}>
                    Отмена
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
