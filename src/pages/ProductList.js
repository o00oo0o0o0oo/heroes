import React, { useRef, useState } from 'react';
import ProductInput from './ProductInput';
import Product from './Product';
import Dummy from '../assets/db/product.json';

// ==========================================
// ProductList 컴포넌트: 상품 데이터 상태(state)와
// 추가(onCreate) / 삭제(onRemove) 기능을 관리하는 부모 컴포넌트
// ==========================================
function ProductList() {
  // 1. 상품 목록 state 선언 (초깃값: JSON 더미 데이터)
  // Dummy.products가 undefined/null일 경우를 대비해 ?? [] 로 빈 배열을 기본값으로 둡니다.
  // setProducts로 배열을 새로 갈아끼울 때마다 화면이 다시 렌더링됩니다.
  const [products, setProducts] = useState(Dummy.products ?? []);

  // 2. 새 상품 등록 시 부여할 고유 ID 관리 (useRef)
  // 기존 상품 개수 + 1부터 시작합니다.
  // 왜 useState가 아니라 useRef를 쓸까?
  // -> ID 값이 바뀐다고 해서 굳이 화면을 다시 그릴 필요는 없지만,
  //    컴포넌트가 다시 렌더링되어도 증가한 번호가 초기화되지 않고 계속 유지되어야 하기 때문입니다.
  //    실제 값은 nextId.current 로 읽고 수정합니다.
  const nextId = useRef((Dummy.products?.length ?? 0) + 1);

  // 3. 상품 삭제 핸들러 (filter로 선택한 id만 제외)
  // 기존 배열을 직접 수정하지 않고, 전달받은 id와 다른 상품들만 남긴 '새 배열'을 만들어 상태를 갱신합니다.
  const onRemove = (id) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );
  };

  // 4. 입력 폼(image, name, price) 값들을 담는 state 객체
  const [inputs, setInputs] = useState({
    image: '',
    name: '',
    price: '',
  });

  // 5. 비구조화 할당(구조 분해 할당)으로 state 값 꺼내기
  // inputs.image, inputs.name, inputs.price 대신 image, name, price로 편하게 쓰기 위함입니다.
  const { image, name, price } = inputs;

  // 입력창(input)의 내용이 바뀔 때마다 실행되는 핸들러
  const onChange = (e) => {
    // e.target에서 input의 name 속성과 현재 입력값(value)을 꺼냅니다.
    // 위에서 이미 구조 분해로 `name` 변수를 만들었기 때문에 충돌을 피하려고 `name: inputName`처럼 별명을 지었습니다.
    const { name: inputName, value } = e.target;

    // 기존 입력값(...prevInputs)은 유지하면서, 바뀐 입력창([inputName])의 값만 덮어씁니다.
    // 대괄호 [inputName] 문법은 변수에 담긴 문자열('image', 'name', 'price')을 객체 키로 쓰겠다는 뜻입니다.
    setInputs((prevInputs) => ({
      ...prevInputs,
      [inputName]: value,
    }));
  };

  // 6. 새 상품 추가 핸들러
  const onCreate = () => {
    const product = {
      id: nextId.current,
      // 이미지 파일명을 비워두면 기본 이미지('img1.png')를 쓰도록 폴백(기본값) 처리
      image: image.trim() || 'img1.png',
      name,
      price,
    };

    // 7. 기존 상품 배열 뒤에 새 상품 객체를 추가한 '새 배열'로 상태 업데이트
    // (React에서는 push()처럼 원본 배열을 직접 바꾸기보다 [...prevProducts, product]처럼 새 배열을 만드는 것이 안전합니다.)
    setProducts((prevProducts) => [...prevProducts, product]);

    // 새 상품을 등록한 뒤 입력창을 빈 칸으로 초기화
    setInputs({
      image: '',
      name: '',
      price: '',
    });

    // 다음 상품이 추가될 때 중복되지 않도록 ref의 현재 ID 값을 1 증가시킵니다.
    nextId.current += 1;
  };

  return (
    // 두 개 이상의 형제 요소를 감싸기 위해 빈 태그(Fragment, <>...</>)를 사용합니다.
    <>
      {/* 1. 새 상품 정보를 입력하고 '추가' 버튼을 누르는 자식 컴포넌트 */}
      {/* state 값과 이벤트 핸들러 함수를 props로 내려줍니다. */}
      <ProductInput
        image={image}
        name={name}
        price={price}
        onChange={onChange}
        onCreate={onCreate}
      />

      {/* 2. 상품 카드 목록을 출력하는 영역 */}
      <ul className='product_list'>
        {/* products 배열을 순회하며 각 상품마다 <Product /> 컴포넌트를 하나씩 만듭니다. */}
        {/* key={product.id}는 React가 각 항목을 구분하고 효율적으로 다시 그리기 위해 꼭 필요한 고유값입니다. */}
        {products.map((product) => (
          <Product
            key={product.id}
            product={product}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </>
  );
}

export default ProductList;