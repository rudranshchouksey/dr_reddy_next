import React from 'react';
import styles from './NewsroomContentBlock.module.scss';
import { Box} from "@mui/material";
import ReadMoreBtn from "@/components/common/ui/ReadMoreBtn";

const NewsroomContentBlock = () => {
  return (
    <div className={styles.newsroomContentBlock}>
      <h1 className={'h2 text-secondary font-weight-400'}>Want more content?</h1>
      <p className={'para-2 text-secondary font-weight-400'} style={{marginTop:"17px"}}>
        Stay in touch with the latest happenings at Dr.Reddy's through our Newsroom
      </p>
      <Box className="lern-more-btn"> <ReadMoreBtn
        btnText="To NewsRoom" 
        link=""
        openInNewTab={false}
        style={{ marginTop: "32px" }}
      />
      </Box>
    </div>
  );
};

export default NewsroomContentBlock;