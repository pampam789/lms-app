export const validateCreatePostData = (req, res, next) => {
    if (!req.body.title) {
        return res.status(400).json({
            message: "ข้อมูลไม่ครบกรุณาใส่ข้อมูลหัวข้อ"
        });
    }

    if (!req.body.content) {
        return res.status(400).json({
            message: "ข้อมูลไม่ครบกรุณาส่งมาให้ครบด้วย"
        });
    }

   if (!req.body.email) {
        return res.status(400).json({
            message: "คุณไม่ได้ใส่ email กรูณาใส่ข้อมูลให้ครบ"
        });
   }
   
    if (!req.body.category) {
        return res.status(400).json({
            message: "ข้อมูลไม่ครบกรุณาส่งมาให้ครบด้วย"
        });
    }
   
    const postCategoryList = ["Math", "English", "Biology"]
    const hasPostCategoryList = postCategoryList.includes(req.body.category)

    if (!hasPostCategoryList) {
        return res.status(400).json({
            message: "กรุณาส่งข้อมูล category ของโพสต์ตามที่กำหนด เช่น 'Math', 'English' และ 'Biology'"
        })
    }
    if (req.body.content.length > 100) {
        return res.status(401).json({
            message: "กรุณาส่งข้อมูล Content ของโพสต์ตามที่กำหนดไม่เกิน 100 ตัวอักษร"
        });
    }

    next();
};