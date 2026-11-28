import { useNavigate } from "react-router-dom";

export default function useExPageService(){
    const navigate = useNavigate();

    const goToExHome = () => {
        navigate("/exercise/ex-home");
    }

    const goToRoutineMain = () => {
        navigate("/exercise/routine");
    }

    const goToAddRoutine = () => {
        navigate("/exercise/add-routine");
    }

    const goToAddExercise = (state = null) => {
        navigate("/exercise/add-ex", { state: state });
    }

    const goToRoutineForExInput = () => {
        navigate("/exercise/routine-for-ex-input");
    }

    const goToExerciseRecord = () => {
        navigate("/exercise");
    }



    // photo
    const goToPhotoMain = () => {
        navigate("/exercise/ex-photo");
    }
    

    const goToAddPhoto = () => {
        navigate("/exercise/add-photo");
    }

    const goToDetailPhoto = (id) => {
        navigate(`/exercise/ex-detail-photo/${id}`);
    }

    const goToPhotoEdit = (id) => {
        navigate(`/exercise/edit-photo/${id}`);
    }

    const goToFollowerList = () => {
        navigate("/exercise/follower-list");
    }

    const goToFollowingList = () => {
        navigate("/exercise/following-list");
    }

    const goToExEdit = (id) => {
        navigate(`/exercise/edit-ex/${id}`)
    }

    return {goToRoutineMain, goToAddRoutine, goToAddExercise, goToRoutineForExInput, goToExerciseRecord,
        goToAddPhoto, goToPhotoMain, goToDetailPhoto, goToPhotoEdit, goToFollowerList, goToFollowingList,
        goToExEdit, goToExHome
    };
}