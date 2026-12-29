# FESI17 프론트엔드 심화 수업 자료

세션마다 브랜치가 하나씩 있고, 이름은 `모듈/세션`입니다. 예를 들어 Tailwind CSS의 S03은 `tailwind/s03`입니다. 세션 브랜치에는 시작 코드가 있고, 수업 노트는 `main` 브랜치의 [notes](notes) 폴더에 있습니다.

## 시작 코드 가져오기

내 프로젝트에서 처음 한 번만 연결합니다.

```bash
# 수업 저장소를 lectures라는 이름으로 연결
git remote add lectures https://github.com/GANGYIKIM/fesi17-lectures.git
```

세션마다 필요한 파일을 가져옵니다. 가져올 폴더는 세션마다 다르니 수업에서 알려 드리는 명령을 쓰세요. **먼저 내 작업을 커밋하세요.** 커밋하지 않은 파일은 덮어써져 사라질 수 있습니다.

```bash
# 수업 저장소에서 S03 파일 받아 오기
git fetch lectures tailwind/s03

# 받아 온 파일을 내 프로젝트에 넣기
git checkout FETCH_HEAD -- src public
```

## 수업 노트 보기

노트는 수업이 끝난 뒤 [notes](notes) 폴더에 모듈별로 올라옵니다. 같은 내용을 md와 pdf로 올리니 편한 쪽으로 보세요. 실습만 하는 세션처럼 노트가 없는 세션도 있습니다.

## 노트를 내 프로젝트에 함께 둘때 주의할 점

Tailwind는 프로젝트 안의 문서도 읽어서, **노트에 적힌 클래스의 CSS까지 만듭니다.** 

- [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned): Tailwind가 어떤 파일을 읽는지
- [Setting your base path](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path): `source()`로 읽을 폴더를 정하는 방법
