import React from 'react';

// ==========================================
// 1. Product 컴포넌트 선언 및 props 구조 분해 할당
// ==========================================
// 부모 컴포넌트로부터 전달받은 props 객체에서 product(상품 정보 객체)와
// onRemove(삭제 실행 함수)를 꺼내서 바로 사용합니다.
function Product({ product, onRemove }) {

  // ==========================================
  // 2. 가격 포맷팅 함수 (천 단위 콤마 붙이기)
  // ==========================================
  // 예: '15000' 또는 15000 -> '15,000' 형태로 변환합니다.
  const formatPrice = (priceStr) => {
    // 가격 데이터가 없거나(null, undefined, 빈 문자열) 0일 경우 빈 문자열 반환
    if (!priceStr) return '';

    // 1) 문자열로 바꾼 뒤(.toString())
    // 2) 기존에 콤마(,)가 있다면 정규식(/,/g)으로 모두 제거하고
    // 3) 10진수 정수(parseInt(..., 10))로 변환합니다.
    const numberPrice = parseInt(priceStr.toString().replace(/,/g, ''), 10);

    // 숫자로 변환할 수 없는 값(NaN)이면 원래 전달받은 값을 그대로 돌려줍니다.
    if (isNaN(numberPrice)) return priceStr;

    // 한국/일반 표기 기준 천 단위 콤마가 찍힌 문자열로 변환 (예: 12000 -> "12,000")
    return numberPrice.toLocaleString();
  };


  // ==========================================
  // 3. 화면(JSX) 렌더링
  // ==========================================
  // React의 JSX에서는 HTML의 class 대신 className을 사용합니다.
  // 중괄호 { } 안에는 JavaScript 변수나 함수 실행 결과를 넣을 수 있습니다.
  return (
    <li>
      {/* public 폴더 기준 이미지 경로를 조합해 상품 이미지를 표시 */}
      <img
        src={`${process.env.PUBLIC_URL}/images/${product.image}`}
        alt={product.name}
      />

      {/* 상품명 출력 */}
      <p>상품명 : {product.name}</p>

      {/* formatPrice 함수로 콤마를 붙인 뒤 '원' 단위 텍스트를 연결 */}
      <p className='price'>상품가격 : {formatPrice(product.price)}원</p>

      {/* 삭제 버튼: 클릭 시 화살표 함수(() => ...)로 감싸서
          페이지가 처음 열릴 때 바로 실행되지 않고, '클릭할 때만' onRemove(product.id)가 호출되도록 합니다. */}
      <p>
        <input
          type='button'
          className='del_btn'
          value='삭제하기'
          onClick={() => onRemove(product.id)}
        />
      </p>
    </li>
  );
}

// 다른 파일에서 import Product from './Product' 형태로 불러 쓸 수 있게 내보내기
export default Product;