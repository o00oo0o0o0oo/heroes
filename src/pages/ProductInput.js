import React, { useState } from 'react';

// ==========================================
// ProductInput 컴포넌트: 새 상품 정보를 입력받고
// 유효성 검사(validate)를 거친 뒤 등록(onCreate)을 요청하는 자식 컴포넌트
// ==========================================
function ProductInput({ image, name, price, onChange, onCreate }) {
  // 1. 필드별 에러 메시지를 담는 state 객체
  // 예: { image: '...', name: '...', price: '...' } 형태로 필요한 항목의 에러만 저장합니다.
  const [errors, setErrors] = useState({});

  // 에러 문구에 적용할 인라인 스타일 객체 (JSX에서는 style에 객체 형태로 전달합니다.)
  const errorStyle = {
    color: '#EC008C',
    fontSize: '12px',
  };

  // 2. 입력값 유효성 검사 함수
  // 모든 항목이 조건에 맞으면 true를 반환하고, 하나라도 잘못되면 에러 메시지를 세팅한 뒤 false를 반환합니다.
  const validate = () => {
    const newErrors = {};

    // 2-1) 이미지 파일명 검사: 공백 제거 후 비어 있는지 확인 -> 허용 확장자인지 정규식으로 확인
    // /i 플래그는 대소문자 구분 없이(.JPG, .PNG 등도 허용) 검사한다는 뜻입니다.
    if (!image.trim()) {
      newErrors.image = '이미지 파일명을 입력하세요.';
    } else if (!/\.(jpg|jpeg|png|gif)$/i.test(image.trim())) {
      newErrors.image = '유효한 이미지 확장자(jpg, jpeg, png, gif)를 입력하세요.';
    }

    // 2-2) 상품명 검사: 앞뒤 공백을 뺀 값이 비어 있는지 확인
    if (!name.trim()) {
      newErrors.name = '상품명을 입력하세요.';
    }

    // 2-3) 가격정보 검사: 비어 있는지 확인 -> 숫자(0~9)로만 이루어졌는지 정규식으로 확인
    if (!price.trim()) {
      newErrors.price = '가격 정보를 입력하세요.';
    } else if (!/^\d+$/.test(price.trim())) {
      newErrors.price = '가격 정보는 숫자만 입력 가능합니다.';
    }

    // 모아둔 에러 객체를 errors state에 반영해 화면에 안내 문구가 뜨도록 합니다.
    setErrors(newErrors);

    // 에러가 하나도 없으면(키 개수가 0이면) 유효성 검사 통과(true)
    return Object.keys(newErrors).length === 0;
  };

  // 3. 가격 입력 시 숫자만 남기도록 거르는 핸들러
  // [^0-9]는 숫자가 아닌 모든 문자를 의미하며, /g는 전체 문자열에서 모두 찾아 빈 문자열('')로 지웁니다.
  const handlePriceChange = (e) => {
    const onlyNumbers = e.target.value.replace(/[^0-9]/g, '');

    // 부모(ProductList)의 onChange가 기대하는 형태({ target: { name, value } })로 맞춰서 전달합니다.
    onChange({
      target: {
        name: 'price',
        value: onlyNumbers,
      },
    });
  };

  // 4. '내용입력' 버튼 클릭 시 실행되는 핸들러
  // 유효성 검사를 먼저 통과해야만 부모의 onCreate()를 호출하고 에러 상태를 초기화합니다.
  const handleClick = () => {
    if (validate()) {
      onCreate();
      setErrors({});
    }
  };

  return (
    <div className='create'>
      {/* 이미지 파일명 입력 영역 */}
      {/* JSX에서는 label의 for 대신 htmlFor를 사용합니다. */}
      <p>
        <label htmlFor='img_filename'>IMG</label>
        <input
          type='text'
          id='img_filename'
          name='image'
          placeholder='예) heroes.jpg'
          onChange={onChange}
          value={image}
        />
        {/* errors.image가 있을 때만 에러 메시지 span을 화면에 렌더링합니다. */}
        {errors.image && <span style={errorStyle}>{errors.image}</span>}
      </p>

      {/* 상품명 입력 영역 */}
      <p>
        <label htmlFor='product_name'>PRODUCT</label>
        <input
          type='text'
          id='product_name'
          name='name'
          placeholder='예) 응원 슬로건 버건디'
          onChange={onChange}
          value={name}
        />
        {errors.name && <span style={errorStyle}>{errors.name}</span>}
      </p>

      {/* 가격정보 입력 영역 */}
      {/* 일반 onChange 대신 handlePriceChange를 연결해 문자가 섞이지 않게 처리합니다. */}
      <p>
        <label htmlFor='price_info'>PRICE</label>
        <input
          type='text'
          id='price_info'
          name='price'
          placeholder='예) 12000'
          onChange={handlePriceChange}
          value={price}
        />
        {errors.price && <span style={errorStyle}>{errors.price}</span>}
      </p>

      {/* 등록 버튼: 클릭 시 즉시 onCreate를 부르지 않고 handleClick에서 먼저 검사합니다. */}
      <p>
        <input
          type='button'
          value='상품 추가'
          className='submit_btn'
          onClick={handleClick}
        />
      </p>
    </div>
  );
}

export default ProductInput;