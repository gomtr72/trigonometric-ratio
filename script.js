const canvas = document.getElementById('unitCircleCanvas');
const ctx = canvas.getContext('2d');
const angleSlider = document.getElementById('angle');
const angleValue = document.getElementById('angleValue');
const sinValue = document.getElementById('sinValue');
const cosValue = document.getElementById('cosValue');
const tanValue = document.getElementById('tanValue');

// 체크박스 요소
const showSinCheckbox = document.getElementById('showSin');
const showCosCheckbox = document.getElementById('showCos');
const showTanCheckbox = document.getElementById('showTan');

// 캔버스 설정
const scale = 200; // 단위원 크기 조절
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
let currentAngle = 45;

// 격자 그리기 함수
function drawGrid() {
    ctx.beginPath();
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 0.5;

    // 세로선
    for (let x = centerX - 300; x <= centerX + 300; x += 50) {
        ctx.moveTo(x, centerY - 300);
        ctx.lineTo(x, centerY + 50);
    }
    // 가로선
    for (let y = centerY - 300; y <= centerY + 50; y += 50) {
        ctx.moveTo(centerX - 300, y);
        ctx.lineTo(centerX + 300, y);
    }
    ctx.stroke();

    // x, y 축 그리기
    ctx.beginPath();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    
    // x축 그리기 (선)
    ctx.moveTo(centerX - 300, centerY);
    ctx.lineTo(centerX + 300, centerY);
    
    // x축 화살표
    ctx.moveTo(centerX + 300, centerY);
    ctx.lineTo(centerX + 290, centerY - 5);
    ctx.moveTo(centerX + 300, centerY);
    ctx.lineTo(centerX + 290, centerY + 5);
    
    // y축 그리기 (선)
    ctx.moveTo(centerX, centerY + 50);
    ctx.lineTo(centerX, centerY - 300);
    
    // y축 화살표
    ctx.moveTo(centerX, centerY - 300);
    ctx.lineTo(centerX - 5, centerY - 290);
    ctx.moveTo(centerX, centerY - 300);
    ctx.lineTo(centerX + 5, centerY - 290);
    
    ctx.stroke();

    // 축 레이블
    ctx.font = '16px Arial';
    ctx.fillStyle = '#000';
    ctx.fillText('x', centerX + 280, centerY + 20);
    ctx.fillText('y', centerX + 10, centerY - 280);
}

// 사분원 그리기 함수
function drawUnitCircle(angle) {
    // 캔버스 초기화
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 격자 그리기
    drawGrid();
    
    // 각도를 라디안으로 변환 (반시계 방향이 양수)
    const radians = angle * Math.PI / 180;
    
    // 1사분면의 사분원만 그리기
    ctx.beginPath();
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 1;
    ctx.moveTo(centerX, centerY - scale); // 시작점을 y축 위의 점으로
    ctx.arc(centerX, centerY, scale, -Math.PI/2, 0);
    ctx.stroke();
    
    // 점 P의 좌표 계산 (원 위의 점)
    const pointX = centerX + Math.cos(radians) * scale;
    const pointY = centerY - Math.sin(radians) * scale;
    
    // sin, cos, tan 값 계산
    const sin = Math.sin(radians);
    const cos = Math.cos(radians);
    const tan = Math.tan(radians);
    
    // 각도 호와 채우기 그리기
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255, 255, 0, 0.2)';
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, 50, 0, -radians, true);  // x축(0)에서 시작해서 반시계 방향으로
    ctx.lineTo(centerX, centerY);
    ctx.fill();
    
    // 각도 호 테두리
    ctx.beginPath();
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    ctx.arc(centerX, centerY, 50, 0, -radians, true);  // x축(0)에서 시작해서 반시계 방향으로
    ctx.stroke();
    
    if (showSinCheckbox.checked) {
        // sin (파란색 수직선)
        ctx.beginPath();
        ctx.strokeStyle = '#2196F3';
        ctx.lineWidth = 2;
        ctx.moveTo(pointX, centerY);
        ctx.lineTo(pointX, pointY);
        ctx.stroke();
    }
    
    if (showCosCheckbox.checked) {
        // cos (빨간색 수평선)
        ctx.beginPath();
        ctx.strokeStyle = '#F44336';
        ctx.lineWidth = 2;
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(pointX, centerY);
        ctx.stroke();
    }
    
    if (showTanCheckbox.checked && angle !== 90) {
        // tan (초록색 선)
        const tanPoint = scale * tan;
        if (tanPoint <= 300) { // tan 값이 너무 크지 않을 때만 그리기
            // 먼저 탄젠트 선 그리기
            ctx.beginPath();
            ctx.strokeStyle = '#4CAF50';
            ctx.lineWidth = 2;
            ctx.moveTo(centerX + scale, centerY);
            ctx.lineTo(centerX + scale, centerY - tanPoint);
            ctx.stroke();
            
            // 그 다음 OP 선분을 탄젠트 선까지 연장
            ctx.beginPath();
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]); // 점선으로 설정
            ctx.moveTo(centerX, centerY);
            const intersectY = centerY - tanPoint;
            ctx.lineTo(centerX + scale, intersectY);
            ctx.stroke();
            ctx.setLineDash([]); // 점선 설정 해제
        }
    }
    
    // 반지름 OP 그리기 (실선)
    ctx.beginPath();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(pointX, pointY);
    ctx.stroke();
    
    // 점 P 그리기
    ctx.beginPath();
    ctx.fillStyle = '#000';
    ctx.arc(pointX, pointY, 4, 0, Math.PI * 2);
    ctx.fill();
    
    // 값 업데이트
    sinValue.textContent = sin.toFixed(4);
    cosValue.textContent = cos.toFixed(4);
    tanValue.textContent = tan.toFixed(4);
    
    // 좌표 레이블 표시
    ctx.font = '16px Arial';
    ctx.fillStyle = '#000';
    ctx.fillText('O', centerX - 20, centerY + 20);
    ctx.fillText('P', pointX + 10, pointY);
    
    // 각도 표시
    ctx.fillStyle = '#000';
    const angleLabelRadius = 35;
    const labelAngle = -radians/2;  // 호의 중간 각도
    const angleLabelX = centerX + angleLabelRadius * Math.cos(labelAngle);
    const angleLabelY = centerY + angleLabelRadius * Math.sin(labelAngle);
    ctx.fillText(`${angle}°`, angleLabelX - 10, angleLabelY);
    
    // 길이 레이블 표시
    if (showSinCheckbox.checked) {
        ctx.fillStyle = '#2196F3';
        // y축과 만나는 지점 근처에 표시
        ctx.fillText('1', centerX - 20, centerY - scale + 20);
        ctx.fillText(`sin ${angle}° = ${sin.toFixed(4)}`, pointX + 10, centerY - (centerY - pointY)/1.3);
    }
    if (showCosCheckbox.checked) {
        ctx.fillStyle = '#F44336';
        // x축과 만나는 지점 근처에 표시
        ctx.fillText('1', centerX + scale - 10, centerY + 20);
        ctx.fillText(`cos ${angle}° = ${cos.toFixed(4)}`, centerX + (pointX - centerX)/2, centerY - 50);
    }
    if (showTanCheckbox.checked && angle !== 90) {
        ctx.fillStyle = '#4CAF50';
        const tanY = scale * tan;
        if (tanY <= 300) {
            ctx.fillText(`tan ${angle}° = ${tan.toFixed(4)}`, centerX + scale + 10, centerY - tanY/1.3);
        }
    }

    // 반지름 1 표시 제거 (이제 x축과 y축 교점에 각각 표시)
}

// 이벤트 리스너
angleSlider.addEventListener('input', (e) => {
    currentAngle = parseInt(e.target.value);
    angleValue.textContent = `${currentAngle}°`;
    drawUnitCircle(currentAngle);
});

[showSinCheckbox, showCosCheckbox, showTanCheckbox].forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        drawUnitCircle(currentAngle);
    });
});

// 초기 그리기
drawUnitCircle(currentAngle); 